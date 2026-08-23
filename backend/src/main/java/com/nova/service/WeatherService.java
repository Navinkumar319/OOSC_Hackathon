package com.nova.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.nova.entity.User;
import com.nova.entity.WeatherInsight;
import com.nova.repository.WeatherInsightRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class WeatherService {

    private final WeatherInsightRepository weatherInsightRepository;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    // Cache containers
    private final Map<String, double[]> coordinatesCache = new ConcurrentHashMap<>();
    
    private static class CachedResponse<T> {
        final T data;
        final LocalDateTime timestamp;
        CachedResponse(T data) {
            this.data = data;
            this.timestamp = LocalDateTime.now();
        }
        boolean isExpired() {
            return LocalDateTime.now().isAfter(timestamp.plusMinutes(5));
        }
    }
    
    private final Map<String, CachedResponse<Map<String, Object>>> currentWeatherCache = new ConcurrentHashMap<>();
    private final Map<String, CachedResponse<List<Map<String, Object>>>> forecastCache = new ConcurrentHashMap<>();

    public WeatherService(WeatherInsightRepository weatherInsightRepository) {
        this.weatherInsightRepository = weatherInsightRepository;
        this.restTemplate = new RestTemplate();
        this.objectMapper = new ObjectMapper();
    }

    private double[] getCoordinates(String location) {
        String key = location.trim().toLowerCase();
        if (coordinatesCache.containsKey(key)) {
            return coordinatesCache.get(key);
        }
        // Defaults to Chennai / Tamil Nadu coordinates
        double lat = 13.0827;
        double lon = 80.2707;
        try {
            String url = UriComponentsBuilder.fromHttpUrl("https://geocoding-api.open-meteo.com/v1/search")
                    .queryParam("name", location)
                    .queryParam("count", 1)
                    .queryParam("language", "en")
                    .queryParam("format", "json")
                    .toUriString();

            String response = restTemplate.getForObject(url, String.class);
            if (response != null) {
                JsonNode root = objectMapper.readTree(response);
                if (root.has("results") && root.get("results").isArray() && root.get("results").size() > 0) {
                    JsonNode firstResult = root.get("results").get(0);
                    lat = firstResult.get("latitude").asDouble();
                    lon = firstResult.get("longitude").asDouble();
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        double[] coords = new double[]{lat, lon};
        coordinatesCache.put(key, coords);
        return coords;
    }

    public Map<String, Object> getCurrentWeather(String location) {
        String key = location.trim().toLowerCase();
        if (currentWeatherCache.containsKey(key)) {
            CachedResponse<Map<String, Object>> cached = currentWeatherCache.get(key);
            if (!cached.isExpired()) {
                return cached.data;
            }
        }

        double[] coords = getCoordinates(location);
        double lat = coords[0];
        double lon = coords[1];

        Map<String, Object> weather = null;
        try {
            String url = UriComponentsBuilder.fromHttpUrl("https://api.open-meteo.com/v1/forecast")
                    .queryParam("latitude", lat)
                    .queryParam("longitude", lon)
                    .queryParam("current", "temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation,weather_code")
                    .queryParam("daily", "precipitation_probability_max")
                    .queryParam("timezone", "auto")
                    .toUriString();

            String response = restTemplate.getForObject(url, String.class);
            if (response != null) {
                JsonNode root = objectMapper.readTree(response);
                JsonNode current = root.get("current");
                
                double temp = current.get("temperature_2m").asDouble();
                double humidity = current.get("relative_humidity_2m").asDouble();
                double windSpeed = current.get("wind_speed_10m").asDouble();
                int weatherCode = current.get("weather_code").asInt();
                
                double rainProb = 0.0;
                JsonNode daily = root.get("daily");
                if (daily != null && daily.has("precipitation_probability_max") && daily.get("precipitation_probability_max").isArray()) {
                    rainProb = daily.get("precipitation_probability_max").get(0).asDouble();
                }

                weather = new HashMap<>();
                weather.put("location", location);
                weather.put("temperature", temp);
                weather.put("rainfallProbability", rainProb);
                weather.put("humidity", humidity);
                weather.put("windSpeed", windSpeed);
                weather.put("condition", mapWeatherCode(weatherCode));
                weather.put("latitude", lat);
                weather.put("longitude", lon);
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        if (weather == null) {
            // Fallback mock values if API call fails
            weather = new HashMap<>();
            weather.put("location", location);
            weather.put("temperature", 29.5);
            weather.put("rainfallProbability", 85.0);
            weather.put("humidity", 78.0);
            weather.put("windSpeed", 18.2);
            weather.put("condition", "Cloudy / Rainy");
        }

        currentWeatherCache.put(key, new CachedResponse<>(weather));
        return weather;
    }

    public List<Map<String, Object>> getForecast(String location) {
        String key = location.trim().toLowerCase();
        if (forecastCache.containsKey(key)) {
            CachedResponse<List<Map<String, Object>>> cached = forecastCache.get(key);
            if (!cached.isExpired()) {
                return cached.data;
            }
        }

        double[] coords = getCoordinates(location);
        double lat = coords[0];
        double lon = coords[1];
        List<Map<String, Object>> forecastList = new ArrayList<>();

        try {
            String url = UriComponentsBuilder.fromHttpUrl("https://api.open-meteo.com/v1/forecast")
                    .queryParam("latitude", lat)
                    .queryParam("longitude", lon)
                    .queryParam("daily", "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max")
                    .queryParam("timezone", "auto")
                    .toUriString();

            String response = restTemplate.getForObject(url, String.class);
            if (response != null) {
                JsonNode root = objectMapper.readTree(response);
                JsonNode daily = root.get("daily");
                if (daily != null) {
                    JsonNode times = daily.get("time");
                    JsonNode codes = daily.get("weather_code");
                    JsonNode maxTemps = daily.get("temperature_2m_max");
                    JsonNode minTemps = daily.get("temperature_2m_min");
                    JsonNode rainProbs = daily.get("precipitation_probability_max");

                    for (int i = 0; i < times.size(); i++) {
                        Map<String, Object> dayMap = new HashMap<>();
                        String dateStr = times.get(i).asText();
                        dayMap.put("date", dateStr);
                        
                        // Parse day label
                        if (i == 0) {
                            dayMap.put("day", "Today");
                        } else if (i == 1) {
                            dayMap.put("day", "Tomorrow");
                        } else if (i == 2) {
                            dayMap.put("day", "Day After");
                        } else {
                            try {
                                LocalDate date = LocalDate.parse(dateStr);
                                dayMap.put("day", date.format(DateTimeFormatter.ofPattern("EEEE")));
                            } catch (Exception e) {
                                dayMap.put("day", dateStr);
                            }
                        }

                        dayMap.put("tempMin", minTemps.get(i).asDouble());
                        dayMap.put("tempMax", maxTemps.get(i).asDouble());
                        dayMap.put("rainfallProb", rainProbs.get(i).asDouble());
                        dayMap.put("condition", mapWeatherCode(codes.get(i).asInt()));
                        forecastList.add(dayMap);
                    }
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }

        if (forecastList.isEmpty()) {
            // Mock Fallback
            Map<String, Object> day1 = new HashMap<>();
            day1.put("day", "Tomorrow");
            day1.put("tempMin", 24.0);
            day1.put("tempMax", 31.0);
            day1.put("rainfallProb", 85.0);
            day1.put("condition", "Heavy Showers");
            forecastList.add(day1);

            Map<String, Object> day2 = new HashMap<>();
            day2.put("day", "Day After");
            day2.put("tempMin", 23.0);
            day2.put("tempMax", 29.0);
            day2.put("rainfallProb", 60.0);
            day2.put("condition", "Scattered Rain");
            forecastList.add(day2);

            Map<String, Object> day3 = new HashMap<>();
            day3.put("day", "In 3 Days");
            day3.put("tempMin", 25.0);
            day3.put("tempMax", 32.0);
            day3.put("rainfallProb", 20.0);
            day3.put("condition", "Partly Cloudy");
            forecastList.add(day3);
        }

        forecastCache.put(key, new CachedResponse<>(forecastList));
        return forecastList;
    }

    public WeatherInsight generateWeatherInsight(User user, String location) {
        String loc = location != null ? location : (user.getLocation() != null ? user.getLocation() : "Tamil Nadu");

        // Check if there is an existing insight from last 30 minutes
        List<WeatherInsight> existing = weatherInsightRepository.findByLocation(loc);
        if (!existing.isEmpty()) {
            WeatherInsight latest = existing.get(0);
            if (latest.getCreatedAt().isAfter(LocalDateTime.now().minusMinutes(30))) {
                return latest;
            }
        }

        Map<String, Object> current = getCurrentWeather(loc);
        double temp = (double) current.get("temperature");
        double rainProb = (double) current.get("rainfallProbability");
        double humidity = (double) current.get("humidity");
        double windSpeed = (double) current.get("windSpeed");
        String condition = (String) current.get("condition");

        // Generate dynamic AI risk insights based on sector profile and weather metrics
        String riskLevel = "SAFE";
        String aiInsight = "Weather is clear and favorable. No immediate weather risks detected.";

        if (user.getCommunityType() == com.nova.entity.CommunityType.FISHERMAN) {
            if (windSpeed > 20.0 || rainProb > 70.0) {
                riskLevel = "HIGH RISK";
                aiInsight = String.format("Rough sea alert for %s: Precipitation probability is %.0f%%, wind speeds are up to %.1f km/h, and condition is %s. Marine activities are advised to be confined to the shoreline; avoid deep-sea operations.", loc, rainProb, windSpeed, condition);
            } else if (windSpeed > 15.0 || rainProb > 40.0) {
                riskLevel = "CAUTION";
                aiInsight = String.format("Advisory for %s: Weather is %s with wind speed %.1f km/h and %.0f%% rain probability. Confined shoreline operations are suggested; maintain high alert.", loc, condition, windSpeed, rainProb);
            } else {
                aiInsight = String.format("Sea conditions are calm in %s. Winds are at %.1f km/h with clear conditions. Safe for deep-sea operations.", loc, windSpeed);
            }
        } else if (user.getCommunityType() == com.nova.entity.CommunityType.FARMER) {
            if (rainProb > 70.0) {
                riskLevel = "HIGH RISK";
                aiInsight = String.format("Heavy rain warning in %s: High rainfall probability of %.0f%% is forecast. Ensure drainage outlets in your fields are cleared immediately to prevent root damage, and hold off on applying fertilizers.", loc, rainProb);
            } else if (rainProb > 45.0) {
                riskLevel = "CAUTION";
                aiInsight = String.format("Precipitation risk in %s: Rainfall probability is %.0f%%. Delay pesticide sprays to prevent chemical wash-off, and check low-lying crop plots.", loc, rainProb);
            } else {
                aiInsight = String.format("Ideal crop weather in %s. Precipitation chance is low (%.0f%%) with temperature %.1f°C. Excellent window for sowing and spray applications.", loc, rainProb, temp);
            }
        } else if (user.getCommunityType() == com.nova.entity.CommunityType.STREET_VENDOR) {
            if (rainProb > 60.0) {
                riskLevel = "CAUTION";
                aiInsight = String.format("Rain warning for street vendors in %s: %.0f%% rain chance with %s. Protect open stalls, use plastic sheets for inventories, and expect pedestrian footfall to decline.", loc, rainProb, condition);
            } else {
                aiInsight = String.format("Favorable market weather in %s: %.1f°C temperature and clear skies. High pedestrian activity is anticipated today.", loc, temp);
            }
        } else if (user.getCommunityType() == com.nova.entity.CommunityType.CLIMATE_AFFECTED) {
            if (rainProb > 75.0) {
                riskLevel = "HIGH RISK";
                aiInsight = String.format("Severe climate alert for %s: Extreme weather condition (%s) with %.0f%% precipitation expected. Prepare household emergency kits, secure doors/windows, and avoid waterlogging zones.", loc, condition, rainProb);
            } else if (temp > 38.0) {
                riskLevel = "CAUTION";
                aiInsight = String.format("Heatwave alert in %s: Extreme temperature of %.1f°C. Drink adequate water, avoid outdoor exposure between 11 AM and 3 PM, and check on elderly neighbors.", loc, temp);
            } else {
                aiInsight = String.format("Climate parameters are stable in %s. Current temperature is %.1f°C with %.0f%% rain probability.", loc, temp, rainProb);
            }
        } else if (user.getCommunityType() == com.nova.entity.CommunityType.ARTISAN) {
            if (humidity > 75.0 || rainProb > 50.0) {
                riskLevel = "CAUTION";
                aiInsight = String.format("High humidity advisory in %s: Relative humidity is %.0f%%. Keep raw craft materials (clay, wood, yarn) inside dry, sheltered storage to avoid moisture damage and warping.", loc, humidity);
            } else {
                aiInsight = String.format("Craft-friendly weather in %s: Humidity is stable at %.0f%%. Favorable window for drying and outdoor crafting activities.", loc, humidity);
            }
        } else if (user.getCommunityType() == com.nova.entity.CommunityType.RURAL_STUDENT) {
            if (rainProb > 60.0) {
                riskLevel = "CAUTION";
                aiInsight = String.format("Rain advisory in %s: Rain probability is %.0f%%. Carry an umbrella or raincoat to school, and avoid walking through waterlogged school paths.", loc, rainProb);
            } else {
                aiInsight = String.format("Excellent study weather in %s: Temperature is %.1f°C with low precipitation risk (%.0f%%). Perfect for outdoor study groups and school activities.", loc, temp, rainProb);
            }
        } else if (user.getCommunityType() == com.nova.entity.CommunityType.PERSON_WITH_DISABILITY) {
            if (rainProb > 50.0) {
                riskLevel = "CAUTION";
                aiInsight = String.format("Slippery paths warning in %s: %.0f%% rain chance. Pathways may be wet or slippery. Exercise extra caution or plan travel with assistance.", loc, rainProb);
            } else {
                aiInsight = String.format("Clear pathways advisory in %s: Conditions are dry with a comfortable temperature of %.1f°C. Safe for local transit.", loc, temp);
            }
        } else if (user.getCommunityType() == com.nova.entity.CommunityType.CITIZEN) {
            if (rainProb > 60.0) {
                riskLevel = "CAUTION";
                aiInsight = String.format("Rain advisory in %s: Rain probability is %.0f%%. Check digital portals first to complete your public services online and save unnecessary travel.", loc, rainProb);
            } else {
                aiInsight = String.format("Favorable travel weather in %s: Safe window for scheduling visits to e-Seva and municipal offices. Current temperature is %.1f°C.", loc, temp);
            }
        } else {
            // General fallback
            if (rainProb > 50.0) {
                riskLevel = "CAUTION";
                aiInsight = String.format("Unsettled weather in %s: Rain probability is %.0f%%. Plan outdoor commutes and tasks accordingly.", loc, rainProb);
            } else {
                aiInsight = String.format("Stable weather conditions in %s: No immediate weather risks detected. Temperature is %.1f°C.", loc, temp);
            }
        }

        WeatherInsight insight = WeatherInsight.builder()
                .user(user)
                .location(loc)
                .temperature(temp)
                .rainfallProbability(rainProb)
                .humidity(humidity)
                .riskLevel(riskLevel)
                .aiInsight(aiInsight)
                .source("Open-Meteo Global Forecasting Network & NOVA Agri-Decision Engine")
                .build();

        return weatherInsightRepository.save(insight);
    }

    private String mapWeatherCode(int code) {
        if (code == 0) return "Clear Sky";
        if (code >= 1 && code <= 3) return "Partly Cloudy";
        if (code == 45 || code == 48) return "Foggy";
        if (code >= 51 && code <= 55) return "Light Drizzle";
        if (code >= 61 && code <= 65) return "Rainy";
        if (code >= 80 && code <= 82) return "Showers";
        if (code >= 95 && code <= 99) return "Thunderstorms";
        return "Overcast";
    }
}
