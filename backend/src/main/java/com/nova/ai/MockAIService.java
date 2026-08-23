package com.nova.ai;

import com.nova.dto.ChatRequest;
import com.nova.dto.ChatResponse;
import com.nova.entity.CommunityType;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Service("mockAiService")
public class MockAIService implements AIService {

    @Override
    public boolean isAvailable() {
        return true;
    }

    @Override
    public ChatResponse chat(ChatRequest request, String systemPrompt) {
        String msg = request.getMessage().toLowerCase();
        CommunityType type = request.getCommunityType();
        boolean isTamil = "ta".equalsIgnoreCase(request.getLanguage());

        if (type == null) {
            type = CommunityType.CITIZEN;
        }

        switch (type) {
            case FARMER:
                return getFarmerResponse(msg, isTamil, request.getLocation());
            case FISHERMAN:
                return getFishermanResponse(msg, isTamil, request.getLocation());
            case ARTISAN:
                return getArtisanResponse(msg, isTamil);
            case STREET_VENDOR:
                return getVendorResponse(msg, isTamil);
            case RURAL_STUDENT:
                return getStudentResponse(msg, isTamil);
            case PERSON_WITH_DISABILITY:
                return getAccessibilityResponse(msg, isTamil);
            case CLIMATE_AFFECTED:
                return getClimateResponse(msg, isTamil);
            case CITIZEN:
            default:
                return getCitizenResponse(msg, isTamil);
        }
    }

    private ChatResponse getFarmerResponse(String msg, boolean isTamil, String location) {
        String loc = location != null ? location : "Tamil Nadu";
        if (isTamil) {
            if (msg.contains("மழை") || msg.contains("rain") || msg.contains("weather")) {
                return ChatResponse.builder()
                        .answer("நாளை உங்கள் பகுதியில் கனமழை பெய்ய வாய்ப்புள்ளது. தக்காளி பயிர்களுக்கு வடிகால் வசதியை உடனடியாக சரிபார்க்கவும்.")
                        .understood("தக்காளி பயிர்களுக்கான வானிலை மற்றும் வடிகால் மேலாண்மை.")
                        .signals(Arrays.asList("வானிலை: 85% மழை பொழிவு", "பயிர்: தக்காளி", "இடம்: " + loc))
                        .recommendation("பயிர்களின் வேர்களில் தண்ணீர் தேங்குவதைத் தவிர்க்க வடிகால் வாய்க்கால்களைச் சுத்தப்படுத்தவும். பூச்சிக்கொல்லி தெளிப்பதைத் தள்ளிப்போடவும்.")
                        .nextSteps(Arrays.asList("வடிகால் அமைப்பைச் சரிபார்க்கவும்", "பயிர் புகைப்படத்தைப் பதிவேற்றவும்"))
                        .confidence(0.92)
                        .sources(Arrays.asList("இந்திய வானிலை ஆய்வு மையம் (IMD)", "வேளாண் துறை வழிகாட்டுதல்"))
                        .build();
            } else if (msg.contains("தக்காளி") || msg.contains("tomato") || msg.contains("pest") || msg.contains("நோய்")) {
                return ChatResponse.builder()
                        .answer("தக்காளியில் இலை சுருட்டல் அல்லது வதங்குதல் நோய் காணப்பட்டால், பாதிக்கப்பட்ட இலைகளை அகற்றிவிட்டு வேப்ப எண்ணெய் தெளிக்கவும்.")
                        .understood("தக்காளி பயிர் நோய் கண்டறிதல் மற்றும் தீர்வு.")
                        .signals(Arrays.asList("பயிர்: தக்காளி", "அறிகுறி: இலை சுருட்டல்", "இடம்: " + loc))
                        .recommendation("பாதிக்கப்பட்ட செடிகளை அகற்றி அழிக்கவும். 3% வேப்ப எண்ணெய் கரைசலைத் தெளிக்கவும்.")
                        .nextSteps(Arrays.asList("பாதிக்கப்பட்ட பயிர் புகைப்படத்தைப் பதிவேற்றவும்", "உள்ளூர் வேளாண் மையத்தை அணுகவும்"))
                        .confidence(0.88)
                        .sources(Arrays.asList("தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழகம் (TNAU) வழிகாட்டி"))
                        .build();
            } else {
                return ChatResponse.builder()
                        .answer("வணக்கம். உங்கள் தக்காளி பயிர், வானிலை அல்லது சந்தை விலை பற்றி ஏதேனும் கேட்க விரும்புகிறீர்களா?")
                        .understood("பொதுவான வேளாண் உதவி.")
                        .signals(Arrays.asList("பயிர்: தக்காளி", "இடம்: " + loc))
                        .recommendation("வானிலை நிலவரம் மற்றும் சந்தை விலைகளை தினசரி சரிபார்க்கவும்.")
                        .nextSteps(Arrays.asList("இன்றைய சந்தை விலையை சரிபார்க்கவும்", "வானிலை எச்சரிக்கையை பார்க்கவும்"))
                        .confidence(0.85)
                        .sources(Arrays.asList("NOVA வேளாண் அறிவுத் தளம்"))
                        .build();
            }
        } else {
            // English
            if (msg.contains("rain") || msg.contains("weather") || msg.contains("tomorrow")) {
                return ChatResponse.builder()
                        .answer("Heavy rainfall is expected in your location (" + loc + ") tomorrow. Please review drainage channels in your tomato fields immediately.")
                        .understood("Weather impact and drainage management for Tomato crops.")
                        .signals(Arrays.asList("Weather: 85% Precipitation", "Crop: Tomato", "Location: " + loc))
                        .recommendation("Clear blockages in the field channels to avoid waterlogging. Suspend any scheduled fertilizer or pesticide sprays.")
                        .nextSteps(Arrays.asList("Verify drainage flows", "Upload crop health photo"))
                        .confidence(0.94)
                        .sources(Arrays.asList("India Meteorological Department (IMD)", "Agricultural Extension Guidelines"))
                        .build();
            } else if (msg.contains("tomato") || msg.contains("pest") || msg.contains("disease") || msg.contains("leaf")) {
                return ChatResponse.builder()
                        .answer("Based on your tomato crop details, the symptom indicates a potential early blight or leaf curl virus. Ensure field sanitation and apply neem oil formulation (3%).")
                        .understood("Tomato crop pest diagnosis.")
                        .signals(Arrays.asList("Crop: Tomato", "Symptoms: Leaf drying/curl", "Location: " + loc))
                        .recommendation("Remove infected leaves instantly. Apply organic neem spray or bio-pesticide to control whiteflies vector.")
                        .nextSteps(Arrays.asList("Upload a leaf image for AI Vision test", "Check weather humidity risk"))
                        .confidence(0.89)
                        .sources(Arrays.asList("Indian Council of Agricultural Research (ICAR)", "TNAU Agritech Portal"))
                        .build();
            } else {
                return ChatResponse.builder()
                        .answer("Welcome. How can I assist you with your farming today? I can help with weather risk, crop health diagnosis, and local market prices.")
                        .understood("General agriculture decision support.")
                        .signals(Arrays.asList("Category: Farmer Support", "Location: " + loc))
                        .recommendation("Keep checking weather alerts and market trends for maximum yields.")
                        .nextSteps(Arrays.asList("Check Today's Market Prices", "Get Weather Insights"))
                        .confidence(0.85)
                        .sources(Arrays.asList("NOVA Knowledge Base"))
                        .build();
            }
        }
    }

    private ChatResponse getFishermanResponse(String msg, boolean isTamil, String location) {
        String loc = location != null ? location : "Rameswaram Coast";
        if (isTamil) {
            return ChatResponse.builder()
                    .answer("நாளை கடல் அலைகளின் உயரம் 2.5 மீட்டர் வரை உயரும் என எதிர்பார்க்கப்படுகிறது. பலத்த காற்று வீசக்கூடும் என்பதால் ஆழ்கடலுக்குச் செல்வதைத் தவிர்க்கவும்.")
                    .understood("கடல் பாதுகாப்பு மற்றும் அலை எச்சரிக்கை.")
                    .signals(Arrays.asList("காற்று வேகம்: 22 knots", "அலை உயரம்: 2.5m", "இடம்: " + loc))
                    .recommendation("பாதுகாப்பு எச்சரிக்கையைப் பின்பற்றி கரைக்கு அருகிலேயே மீன்பிடிக்கவும் அல்லது நாளை கடலுக்குச் செல்வதை ஒத்திவைக்கவும்.")
                    .nextSteps(Arrays.asList("நாளைய கடல் வரைபடத்தை சரிபார்க்கவும்", "மீன் சந்தை விலையை பார்க்கவும்"))
                    .confidence(0.95)
                    .sources(Arrays.asList("இந்திய தேசிய பெருங்கடல் தகவல் சேவைகள் மையம் (INCOIS)"))
                    .build();
        } else {
            return ChatResponse.builder()
                    .answer("Wave height is expected to reach 2.5 meters tomorrow with winds up to 22 knots. It is advised to avoid deep-sea fishing.")
                    .understood("Ocean safety and wave condition warning.")
                    .signals(Arrays.asList("Wind Speed: 22 knots", "Wave Height: 2.5m", "Location: " + loc))
                    .recommendation("Follow the safety advisory. Stay close to the shore or postpone deep-sea trips until conditions stabilize.")
                    .nextSteps(Arrays.asList("Check Live Marine Map", "View Local Catch Prices"))
                    .confidence(0.96)
                    .sources(Arrays.asList("Indian National Centre for Ocean Information Services (INCOIS)"))
                    .build();
        }
    }

    private ChatResponse getArtisanResponse(String msg, boolean isTamil) {
        if (isTamil) {
            return ChatResponse.builder()
                    .answer("உங்கள் கைவினைப் பொருளின் புகைப்படத்திற்கு ஏற்ற தலைப்பு: 'பாரம்பரிய மரக் கைவினைப் பொம்மை'. விளம்பரம்: 'சுற்றுச்சூழலுக்கு உகந்த, இயற்கை வண்ணங்களால் தீட்டப்பட்ட கலைப்பொருள்'.")
                    .understood("கைவினைப் பொருள் சந்தைப்படுத்தல் மற்றும் விலை நிர்ணயம்.")
                    .signals(Arrays.asList("பொருள்: மர பொம்மை", "வகை: பாரம்பரிய கலைப்பொருள்"))
                    .recommendation("பொருளின் பாரம்பரிய மதிப்பைக் குறிப்பிட்டு சமூக வலைதளங்களில் விளம்பரப்படுத்தவும். ஆரம்ப விலையாக ₹450-₹600 வரை நிர்ணயிக்கலாம்.")
                    .nextSteps(Arrays.asList("தயாரிப்பு அட்டவணை முன்னோட்டத்தை பார்க்கவும்", "சந்தை விலையை ஒப்பிடவும்"))
                    .confidence(0.87)
                    .sources(Arrays.asList("கைவினைத் தொழில் மேம்பாட்டு வாரியம்", "NOVA சந்தை ஆய்வு"))
                    .build();
        } else {
            return ChatResponse.builder()
                    .answer("Suggested Product Title: 'Handcrafted Traditional Wooden Toy'. Description: 'Eco-friendly, painted with natural dyes, representing heritage artistry.' Suitable Pricing: ₹450-₹600.")
                    .understood("Artisan product cataloguing and digital marketing support.")
                    .signals(Arrays.asList("Material: Wooden Handicrafts", "Style: Traditional Art"))
                    .recommendation("Highlight the eco-friendly aspects and direct artisan craftsmanship in your catalog. List it on Government e-Marketplace (GeM).")
                    .nextSteps(Arrays.asList("Preview Generated Catalog Card", "Compare Similar E-Commerce Pricing"))
                    .confidence(0.90)
                    .sources(Arrays.asList("All India Handicrafts Board", "E-Commerce Market Trends"))
                    .build();
        }
    }

    private ChatResponse getVendorResponse(String msg, boolean isTamil) {
        if (isTamil) {
            return ChatResponse.builder()
                    .answer("இன்று மாலை உங்கள் பகுதியில் ஒரு கோவில் திருவிழா நடைபெறுகிறது. பூக்கள் மற்றும் பழங்களுக்கான தேவை 40% அதிகரிக்க வாய்ப்புள்ளது.")
                    .understood("தெருவோர வியாபாரிகளுக்கான தேவை கணிப்பு.")
                    .signals(Arrays.asList("சமிக்ஞை: உள்ளூர் திருவிழா", "அதிகரிக்கும் தேவை: 40%"))
                    .recommendation("இன்று மாலை வியாபாரத்திற்கு கூடுதல் பூக்கள் மற்றும் பழங்களை இருப்பு வைக்கவும். வாடிக்கையாளர் நெரிசலை எதிர்கொள்ள தயாராக இருக்கவும்.")
                    .nextSteps(Arrays.asList("இருப்பு திட்டமிடலை சரிபார்க்கவும்", "நிதி மேலாண்மை வழிகாட்டியை பார்க்கவும்"))
                    .confidence(0.85)
                    .sources(Arrays.asList("உள்ளூர் நாட்காட்டி தரவு", "முந்தைய வார சந்தை போக்குகள்"))
                    .build();
        } else {
            return ChatResponse.builder()
                    .answer("There is a local festival occurring nearby this evening. Flower and fruit demands are estimated to rise by 40% in your vending zone.")
                    .understood("Vending location demand and inventory planning.")
                    .signals(Arrays.asList("Signal: Local Event/Festival", "Demand Hike: +40%"))
                    .recommendation("Procure an extra 30-40% inventory of festive items. Ensure digital payment scanner is fully operational for fast transactions.")
                    .nextSteps(Arrays.asList("Plan Vending Stock", "View Micro-Loan Schemes"))
                    .confidence(0.88)
                    .sources(Arrays.asList("Community Calendars", "Vendor Historic Vending Index"))
                    .build();
        }
    }

    private ChatResponse getStudentResponse(String msg, boolean isTamil) {
        if (isTamil) {
            return ChatResponse.builder()
                    .answer("பின்னங்கள் (Fractions) பற்றிய எளிய விளக்கம்: ஒரு பொருளின் சமமான பகுதிகளைக் குறிப்பதே பின்னம் ஆகும். உதாரணம்: ஒரு கேக்கை 4 துண்டுகளாக வெட்டி, அதில் ஒரு துண்டை எடுத்தால் அது 1/4 ஆகும்.")
                    .understood("கல்வி வழிகாட்டி - கணித விளக்கம்.")
                    .signals(Arrays.asList("பாடம்: கணிதம்", "தலைப்பு: பின்னங்கள்", "நிலை: ஆரம்ப பள்ளி"))
                    .recommendation("கேக் அல்லது சப்பாத்தியை உதாரணங்களாகப் பயன்படுத்திப் பயிற்சி செய்யுங்கள். பின்வரும் பயிற்சி வினாவிற்குப் பதிலளிக்கவும்.")
                    .nextSteps(Arrays.asList("பயிற்சி வினாக்களைத் தொடங்கவும்", "விளக்கக் காணொளியைப் பார்க்கவும்"))
                    .confidence(0.95)
                    .sources(Arrays.asList("தமிழ்நாடு பள்ளி கல்வி பாடத்திட்டம்", "NOVA கல்வி தளம்"))
                    .build();
        } else {
            return ChatResponse.builder()
                    .answer("A fraction represents a part of a whole. For example, if you divide a pizza into 4 equal slices, and eat 1 slice, you have eaten 1/4 of the pizza.")
                    .understood("Educational explanation of Fractions.")
                    .signals(Arrays.asList("Subject: Mathematics", "Topic: Fractions", "Grade: Primary School"))
                    .recommendation("Use visual circular objects (like pizza or rotis) to practice division concepts. Solve the practice quiz attached.")
                    .nextSteps(Arrays.asList("Start Interactive Practice Quiz", "Ask a follow-up question"))
                    .confidence(0.97)
                    .sources(Arrays.asList("NCERT Syllabus Standards", "NOVA Academic Assistant"))
                    .build();
        }
    }

    private ChatResponse getAccessibilityResponse(String msg, boolean isTamil) {
        if (isTamil) {
            return ChatResponse.builder()
                    .answer("உங்களுக்காகப் பக்கத்தின் எழுத்து அளவை அதிகரித்துள்ளோம் மற்றும் எளிய மொழி அமைப்பை இயக்கியுள்ளோம். ஏதேனும் உதவி தேவையா?")
                    .understood("மாற்றுத்திறனாளிகளுக்கான அணுகல் உதவி.")
                    .signals(Arrays.asList("தேவை: எளிய வாசிப்பு", "அமைப்பு: பெரிய எழுத்துக்கள்"))
                    .recommendation("குரல் வழிகாட்டுதல் மூலம் பக்கத்தை எளிதாக இயக்க குரல் பொத்தானை அழுத்தவும்.")
                    .nextSteps(Arrays.asList("குரல் வழிகாட்டுதலை இயக்கு", "மாறுபட்ட வண்ணங்களை மாற்று"))
                    .confidence(0.90)
                    .sources(Arrays.asList("அணுகல் வழிகாட்டி (WCAG 2.1)"))
                    .build();
        } else {
            return ChatResponse.builder()
                    .answer("I have simplified the text layout and increased the font size to support your accessibility preferences. You can also trigger voice commands.")
                    .understood("Accessibility optimization request.")
                    .signals(Arrays.asList("Needs: Simplified View", "Mode: High Contrast/Large Text"))
                    .recommendation("Click the Voice Navigation button (bottom bar) to control the application using simple spoken commands.")
                    .nextSteps(Arrays.asList("Enable Voice Navigation", "Change Theme Contrast"))
                    .confidence(0.93)
                    .sources(Arrays.asList("Web Content Accessibility Guidelines (WCAG)"))
                    .build();
        }
    }

    private ChatResponse getClimateResponse(String msg, boolean isTamil) {
        if (isTamil) {
            return ChatResponse.builder()
                    .answer("வெப்ப அலை எச்சரிக்கை: அடுத்த மூன்று நாட்களுக்கு உங்கள் பகுதியில் வெப்பநிலை 42°C வரை உயரக்கூடும். மதியம் 12 மணி முதல் 3 மணி வரை நேரடியாக வெளியில் செல்வதைத் தவிர்க்கவும்.")
                    .understood("பருவநிலை மற்றும் பேரிடர் முன்னெச்சரிக்கை.")
                    .signals(Arrays.asList("அபாயம்: வெப்ப அலை", "வெப்பநிலை: 42°C", "ஆபத்து நிலை: அதிகம்"))
                    .recommendation("போதிய அளவு குடிநீர் அருந்தவும், கால்நடைகளை நிழலான இடங்களில் கட்டவும். அவசர உதவி எண்களைக் குறித்துக் கொள்ளவும்.")
                    .nextSteps(Arrays.asList("அவசர கால தற்காப்பு வழிகள்", "நிவாரண முகாம்களைக் கண்டறியவும்"))
                    .confidence(0.96)
                    .sources(Arrays.asList("மாநில பேரிடர் மேலாண்மை ஆணையம் (SDMA)"))
                    .build();
        } else {
            return ChatResponse.builder()
                    .answer("Heatwave Alert: Temperatures in your block are projected to touch 42°C for the next 3 days. Please avoid direct sunlight between 12 PM and 3 PM.")
                    .understood("Climate and disaster risk warning.")
                    .signals(Arrays.asList("Risk: Extreme Heatwave", "Projected Temp: 42°C", "Risk Level: HIGH"))
                    .recommendation("Stay hydrated, keep livestock sheltered under shade, and monitor government weather broadcasts.")
                    .nextSteps(Arrays.asList("View Preparation Checklists", "Check Emergency Contact Numbers"))
                    .confidence(0.97)
                    .sources(Arrays.asList("State Disaster Management Authority (SDMA)", "National Disaster Guidelines"))
                    .build();
        }
    }

    private ChatResponse getCitizenResponse(String msg, boolean isTamil) {
        if (isTamil) {
            return ChatResponse.builder()
                    .answer("குடும்ப அட்டைக்கு (Ration Card) விண்ணப்பிக்கத் தேவையான ஆவணங்கள்: ஆதார் அட்டை, முகவரிச் சான்று, மற்றும் குடும்ப உறுப்பினர்களின் புகைப்படங்கள்.")
                    .understood("அரசு சேவைகள் - குடும்ப அட்டை விண்ணப்பம்.")
                    .signals(Arrays.asList("சேவை: குடும்ப அட்டை", "வகை: பொது மக்கள் சேவை"))
                    .recommendation("அருகிலுள்ள இ-சேவை மையத்திற்குச் சென்று தேவையான ஆவணங்களுடன் விண்ணப்பிக்கவும் அல்லது ஆன்லைனில் விண்ணப்பிக்கவும்.")
                    .nextSteps(Arrays.asList("அருகிலுள்ள இ-சேவை மையத்தைக் கண்டறியவும்", "விண்ணப்ப படிவத்தைப் பதிவிறக்கவும்"))
                    .confidence(0.91)
                    .sources(Arrays.asList("தமிழ்நாடு பொது விநியோகத் திட்டம் (TNPDS)"))
                    .build();
        } else {
            return ChatResponse.builder()
                    .answer("To apply for a Smart Ration Card, you require: Aadhaar Card, proof of address (electricity bill/rent agreement), and passport size photos of all family members.")
                    .understood("Public Services - Ration Card application process.")
                    .signals(Arrays.asList("Service: Smart Ration Card", "Category: Public Administration"))
                    .recommendation("Apply online at the official state portal or visit the nearest E-Seva Kendra with copies of your documents.")
                    .nextSteps(Arrays.asList("Find Nearest E-Seva Centre", "Download Document Checklist"))
                    .confidence(0.92)
                    .sources(Arrays.asList("TNPDS Public Portal", "National Government Services Directory"))
                    .build();
        }
    }
}
