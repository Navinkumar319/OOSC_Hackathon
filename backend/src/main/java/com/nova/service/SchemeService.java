package com.nova.service;

import com.nova.entity.Scheme;
import com.nova.entity.SchemeMatch;
import com.nova.entity.User;
import com.nova.repository.SchemeMatchRepository;
import com.nova.repository.SchemeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class SchemeService {

    private final SchemeRepository schemeRepository;
    private final SchemeMatchRepository schemeMatchRepository;

    public SchemeService(SchemeRepository schemeRepository,
                         SchemeMatchRepository schemeMatchRepository) {
        this.schemeRepository = schemeRepository;
        this.schemeMatchRepository = schemeMatchRepository;
    }

    @Transactional
    public List<SchemeMatch> matchSchemes(User user, Map<String, Object> criteria) {
        String category = criteria.containsKey("occupation") ? criteria.get("occupation").toString() : "";
        if (category.isEmpty() && user.getCommunityType() != null) {
            category = user.getCommunityType().name();
        }

        // Fetch schemes matching category
        List<Scheme> allSchemes = schemeRepository.findAll();
        List<SchemeMatch> matches = new ArrayList<>();

        for (Scheme scheme : allSchemes) {
            boolean matchesCategory = scheme.getCategory().equalsIgnoreCase(category) || 
                                      scheme.getCategory().equalsIgnoreCase("ALL");
            
            if (matchesCategory) {
                // Perform eligibility validation check (e.g. income range)
                double confidence = 0.95;
                boolean verificationRequired = false;
                String reason = "Your profile matches the targeted beneficiary group ('" + scheme.getCategory() + "').";
                
                if (criteria.containsKey("income")) {
                    try {
                        double income = Double.parseDouble(criteria.get("income").toString());
                        if (income > 150000 && scheme.getDescription().toLowerCase().contains("low income")) {
                            confidence = 0.40;
                            reason = "Your declared income is slightly above the typical threshold for low-income support.";
                            verificationRequired = true;
                        }
                    } catch (Exception e) {
                        // ignore parsing errors
                    }
                }

                SchemeMatch match = SchemeMatch.builder()
                        .user(user)
                        .schemeName(scheme.getName())
                        .reason(reason)
                        .eligibility(scheme.getEligibility())
                        .documents(scheme.getDocuments())
                        .officialSource(scheme.getOfficialUrl())
                        .confidence(confidence)
                        .verificationRequired(verificationRequired)
                        .build();

                matches.add(schemeMatchRepository.save(match));
            }
        }

        return matches;
    }
}
