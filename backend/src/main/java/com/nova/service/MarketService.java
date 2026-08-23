package com.nova.service;

import com.nova.entity.MarketInsight;
import com.nova.entity.User;
import com.nova.repository.MarketInsightRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.*;

@Service
public class MarketService {

    private final MarketInsightRepository marketInsightRepository;

    public MarketService(MarketInsightRepository marketInsightRepository) {
        this.marketInsightRepository = marketInsightRepository;
    }

    public List<Map<String, Object>> getMarketPrices() {
        List<Map<String, Object>> prices = new ArrayList<>();

        prices.add(createPriceRecord("Tomato", "Koyambedu (Chennai)", 38.0, "kg", "UP"));
        prices.add(createPriceRecord("Tomato", "Madurai Mandi", 45.0, "kg", "UP"));
        prices.add(createPriceRecord("Paddy (Rice)", "Coimbatore Market", 2200.0, "quintal", "STABLE"));
        prices.add(createPriceRecord("Banana (Jel)", "Trichy Mandi", 350.0, "tarn", "DOWN"));
        prices.add(createPriceRecord("Turmeric", "Erode Mandi", 8500.0, "quintal", "UP"));

        return prices;
    }

    public MarketInsight generateMarketInsight(User user, String product) {
        String prod = product != null ? product : "Tomato";
        
        // Find existing from last 30 minutes
        List<MarketInsight> existing = marketInsightRepository.findByProduct(prod);
        if (!existing.isEmpty()) {
            MarketInsight latest = existing.get(0);
            if (latest.getCreatedAt().isAfter(LocalDateTime.now().minusMinutes(30))) {
                return latest;
            }
        }

        // Default crop-pricing insight
        double price = 45.0;
        String market = "Madurai Mandi";
        String trend = "UP";
        String aiInsight = "Tomato prices have risen by 15% due to rain disruption in supply chain. " +
                "Selling your yield at Madurai Mandi (₹45/kg) will fetch 18% higher revenue compared to " +
                "Koyambedu (₹38/kg) after accounting for transit charges. Demand is expected to stay strong for 5 more days.";

        if (user.getCommunityType() == com.nova.entity.CommunityType.FISHERMAN) {
            prod = "King Fish";
            price = 450.0;
            market = "Kasimedu Harbour";
            trend = "UP";
            aiInsight = "Due to the deep-sea fishing advisory, local fresh catch volumes are down by 30%. " +
                    "Prices for King Fish at Kasimedu have climbed to ₹450/kg. If you have catch, " +
                    "distribute it to local markets immediately to leverage the supply gap.";
        } else if (user.getCommunityType() == com.nova.entity.CommunityType.ARTISAN) {
            prod = "Wooden Craft";
            price = 550.0;
            market = "Crafts Bazaar Online";
            trend = "UP";
            aiInsight = "Demand for traditional eco-friendly crafts is trending UP. " +
                    "Listing your crafts on the Government e-Marketplace (GeM) can increase sales visibility by 50% " +
                    "compared to local physical brokers. Recommended base pricing: ₹550/unit.";
        }

        MarketInsight insight = MarketInsight.builder()
                .user(user)
                .product(prod)
                .market(market)
                .price(price)
                .unit("kg")
                .trend(trend)
                .aiInsight(aiInsight)
                .source("Agmarknet & NOVA Market Intelligence Engine")
                .build();

        return marketInsightRepository.save(insight);
    }

    private Map<String, Object> createPriceRecord(String product, String market, double price, String unit, String trend) {
        Map<String, Object> rec = new HashMap<>();
        rec.put("product", product);
        rec.put("market", market);
        rec.put("price", price);
        rec.put("unit", unit);
        rec.put("trend", trend);
        return rec;
    }
}
