package com.nova.controller;

import com.nova.security.UserDetailsImpl;
import com.nova.storage.FileStorageService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/artisan")
public class ArtisanController {

    private final FileStorageService fileStorageService;

    @Value("${app.storage.url:http://localhost:8080/api/files/}")
    private String storageUrl;

    public ArtisanController(FileStorageService fileStorageService) {
        this.fileStorageService = fileStorageService;
    }

    @PostMapping("/product-analyze")
    public ResponseEntity<Map<String, Object>> analyzeProduct(
            @AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestParam("category") String category,
            @RequestParam("image") MultipartFile image) {

        if (userDetails == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not authenticated.");
        }

        String fileName = fileStorageService.storeFile(image);
        String imageUrl = storageUrl + fileName;

        // Generate mock AI description and catalog parameters
        Map<String, Object> product = new HashMap<>();
        product.put("imageUrl", imageUrl);
        product.put("category", category);

        if ("handicrafts".equalsIgnoreCase(category) || "wood".equalsIgnoreCase(category)) {
            product.put("title", "Premium Handcrafted Rosewood Elephant");
            product.put("description", "Exquisite rosewood elephant sculpture, meticulously carved by hand. Displays traditional Indian design elements using sustainable, natural wood and polished with organic wax.");
            product.put("targetCustomer", "Home Decor Enthusiasts, Cultural Collectors, Gift Buyers");
            product.put("marketingSuggestion", "Market as 'Eco-Friendly Heritage Woodwork'. Ideal for selling on Etsy and at state tourism handicraft shops (like Poompuhar).");
            product.put("recommendedPriceRange", "₹1,200 - ₹1,800");
            product.put("pricingFactors", "Material: ₹350, Labor (8 hours): ₹700, Buffer: ₹150");
        } else if ("pottery".equalsIgnoreCase(category) || "clay".equalsIgnoreCase(category)) {
            product.put("title", "Terracotta Natural Cooling Water Jug");
            product.put("description", "Hand-fired clay terracotta water container that naturally cools water through evaporation. Painted with traditional clay pigments, free from lead or chemical glazes.");
            product.put("targetCustomer", "Eco-conscious Households, Summer Cooling Product Seekers");
            product.put("marketingSuggestion", "Highlight health and environmental benefits ('Nature's Refrigerator'). Focus on local urban farmer markets and organic food chains.");
            product.put("recommendedPriceRange", "₹250 - ₹400");
            product.put("pricingFactors", "Material: ₹40, Labor (1.5 hours): ₹120, Firing: ₹30");
        } else {
            product.put("title", "Artisan Heritage Textile / Craft Item");
            product.put("description", "Premium quality traditional craft item, hand-made using authentic techniques preserved across generations.");
            product.put("targetCustomer", "Sustainable Fashion / Crafts Consumers");
            product.put("marketingSuggestion", "Focus on the unique heritage backstory and the artisan's personal signature. Share production clips on social media.");
            product.put("recommendedPriceRange", "₹500 - ₹900");
            product.put("pricingFactors", "Material: ₹150, Labor (4 hours): ₹350");
        }

        product.put("confidence", 0.91);
        product.put("source", "NOVA Catalog Builder AI");

        return ResponseEntity.ok(product);
    }
}
