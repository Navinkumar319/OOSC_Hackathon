package com.nova.service;

import com.nova.entity.*;
import com.nova.repository.CommunityProfileRepository;
import com.nova.repository.SchemeRepository;
import com.nova.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CommunityProfileRepository communityProfileRepository;
    private final SchemeRepository schemeRepository;
    private final PasswordEncoder passwordEncoder;

    public DatabaseSeeder(UserRepository userRepository,
                          CommunityProfileRepository communityProfileRepository,
                          SchemeRepository schemeRepository,
                          PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.communityProfileRepository = communityProfileRepository;
        this.schemeRepository = schemeRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        seedUsers();
        seedSchemes();
    }

    private void seedUsers() {
        if (userRepository.count() == 0) {
            String defaultPass = passwordEncoder.encode("password123");

            // 1. Admin
            User admin = User.builder()
                    .name("NOVA Administrator")
                    .email("admin@nova.demo")
                    .passwordHash(defaultPass)
                    .phone("9999999999")
                    .role(Role.ADMIN)
                    .preferredLanguage("en")
                    .location("New Delhi")
                    .build();
            userRepository.save(admin);

            // 2. Farmer
            User farmer = User.builder()
                    .name("Selvam Murugesan")
                    .email("farmer@nova.demo")
                    .passwordHash(defaultPass)
                    .phone("9876543210")
                    .role(Role.USER)
                    .preferredLanguage("ta")
                    .communityType(CommunityType.FARMER)
                    .location("Madurai, Tamil Nadu")
                    .build();
            User savedFarmer = userRepository.save(farmer);
            
            CommunityProfile farmerProfile = CommunityProfile.builder()
                    .user(savedFarmer)
                    .communityType(CommunityType.FARMER)
                    .occupation("Agriculture / Tomato Farming")
                    .location("Madurai")
                    .district("Madurai")
                    .state("Tamil Nadu")
                    .crops("Tomato, Chilli")
                    .build();
            communityProfileRepository.save(farmerProfile);

            // 3. Fisherman
            User fisherman = User.builder()
                    .name("Karthik Fisher")
                    .email("fisherman@nova.demo")
                    .passwordHash(defaultPass)
                    .phone("8765432109")
                    .role(Role.USER)
                    .preferredLanguage("ta")
                    .communityType(CommunityType.FISHERMAN)
                    .location("Rameswaram, Tamil Nadu")
                    .build();
            User savedFisherman = userRepository.save(fisherman);

            CommunityProfile fishermanProfile = CommunityProfile.builder()
                    .user(savedFisherman)
                    .communityType(CommunityType.FISHERMAN)
                    .occupation("Marine Fishing")
                    .location("Rameswaram Coast")
                    .district("Ramanathapuram")
                    .state("Tamil Nadu")
                    .build();
            communityProfileRepository.save(fishermanProfile);

            // 4. Artisan
            User artisan = User.builder()
                    .name("Anjali Devi")
                    .email("artisan@nova.demo")
                    .passwordHash(defaultPass)
                    .phone("7654321098")
                    .role(Role.USER)
                    .preferredLanguage("en")
                    .communityType(CommunityType.ARTISAN)
                    .location("Kanchipuram, Tamil Nadu")
                    .build();
            User savedArtisan = userRepository.save(artisan);

            CommunityProfile artisanProfile = CommunityProfile.builder()
                    .user(savedArtisan)
                    .communityType(CommunityType.ARTISAN)
                    .occupation("Silk Weaving")
                    .location("Kanchipuram")
                    .district("Kanchipuram")
                    .state("Tamil Nadu")
                    .businessType("Handloom Weaving")
                    .build();
            communityProfileRepository.save(artisanProfile);

            // 5. Student
            User student = User.builder()
                    .name("Raju Kumar")
                    .email("student@nova.demo")
                    .passwordHash(defaultPass)
                    .phone("6543210987")
                    .role(Role.USER)
                    .preferredLanguage("en")
                    .communityType(CommunityType.RURAL_STUDENT)
                    .location("Dharmapuri, Tamil Nadu")
                    .build();
            User savedStudent = userRepository.save(student);

            CommunityProfile studentProfile = CommunityProfile.builder()
                    .user(savedStudent)
                    .communityType(CommunityType.RURAL_STUDENT)
                    .occupation("Student - Class 8")
                    .location("Dharmapuri")
                    .district("Dharmapuri")
                    .state("Tamil Nadu")
                    .build();
            communityProfileRepository.save(studentProfile);
        }
    }

    private void seedSchemes() {
        if (schemeRepository.count() == 0) {
            // Farmer scheme
            schemeRepository.save(Scheme.builder()
                    .name("PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)")
                    .description("Income support scheme providing ₹6,000 per year in three equal installments to all landholding farmer families across India.")
                    .eligibility("All small and marginal landholder farmer families owning cultivable land.")
                    .documents("Aadhaar Card, Land ownership papers (Patta/Chitta), Bank Account details")
                    .state("All")
                    .officialUrl("https://pmkisan.gov.in/")
                    .category("FARMER")
                    .benefits("Direct cash transfer of ₹6,000 per year in three equal installments of ₹2,000 directly into the bank accounts of farmers.")
                    .status("ACTIVE")
                    .verificationRequired(false)
                    .lastVerified(LocalDateTime.now())
                    .build());

            // Fisherman scheme
            schemeRepository.save(Scheme.builder()
                    .name("PMMSY (Pradhan Mantri Matsya Sampada Yojana)")
                    .description("Financial assistance for fishermen, including insurance cover, vessel upgrades, and support during the fishing ban period.")
                    .eligibility("Active marine/inland fishermen, fish workers, and members of cooperative societies.")
                    .documents("Fisherman ID Card, Aadhaar Card, Bank Passbook, Co-operative Membership Proof")
                    .state("All")
                    .officialUrl("https://pmmsy.dof.gov.in/")
                    .category("FISHERMAN")
                    .benefits("Assistance for boat modernization, insurance cover, and livelihood support during seasonal bans.")
                    .status("ACTIVE")
                    .verificationRequired(false)
                    .lastVerified(LocalDateTime.now())
                    .build());

            // Artisan scheme
            schemeRepository.save(Scheme.builder()
                    .name("Ambedkar Hastshilp Vikas Yojana (AHVY)")
                    .description("Mobilization of artisans into self-help groups, providing design upgrades, toolkits, and infrastructure support.")
                    .eligibility("Traditional handicrafts artisans holding an Artisan Pehchan Card.")
                    .documents("Artisan Card, Aadhaar Card, Bank Account, Skill certificate (if any)")
                    .state("All")
                    .officialUrl("https://handicrafts.nic.in/")
                    .category("ARTISAN")
                    .benefits("Financial grants for toolkits, design workshop sponsorships, and direct access to state craft exhibitions.")
                    .status("ACTIVE")
                    .verificationRequired(false)
                    .lastVerified(LocalDateTime.now())
                    .build());

            // Street Vendor scheme
            schemeRepository.save(Scheme.builder()
                    .name("PM SVANidhi (PM Street Vendor's AtmaNirbhar Nidhi)")
                    .description("Micro-credit scheme providing a collateral-free working capital loan of up to ₹10,000 for the first tranche, followed by ₹20,000 and ₹50,000 for subsequent repayments.")
                    .eligibility("Street vendors vending in urban, pre-urban, or rural areas before March 2020.")
                    .documents("Certificate of Vending (CoV), Aadhaar Card, Bank Account details")
                    .state("All")
                    .officialUrl("https://pmsvanidhi.mohua.gov.in/")
                    .category("STREET_VENDOR")
                    .benefits("Collateral-free working capital loan up to ₹10,000 (first tranche) with interest subsidies.")
                    .status("ACTIVE")
                    .verificationRequired(true)
                    .lastVerified(LocalDateTime.now())
                    .build());

            // Student scheme
            schemeRepository.save(Scheme.builder()
                    .name("National Means-cum-Merit Scholarship (NMMS)")
                    .description("Scholarship of ₹12,000 per annum to meritorious students of economically weaker sections to arrest dropouts at class VIII.")
                    .eligibility("Students of Class IX whose parental income is not more than ₹3,50,000 per annum and who score 55% in class VIII.")
                    .documents("Class VIII Marksheet, Income Certificate, Aadhaar, Bank Details")
                    .state("All")
                    .officialUrl("https://scholarships.gov.in/")
                    .category("RURAL_STUDENT")
                    .benefits("A scholarship award of ₹12,000 per academic year from Class IX through Class XII.")
                    .status("ACTIVE")
                    .verificationRequired(true)
                    .lastVerified(LocalDateTime.now())
                    .build());

            // Disability scheme
            schemeRepository.save(Scheme.builder()
                    .name("UDID Card (Unique Disability Identity Card)")
                    .description("National database for PwD, enabling direct delivery of government benefits, travel concessions, and education scholarships.")
                    .eligibility("Persons with a disability percentage of 40% or more, certified by a medical authority.")
                    .documents("Disability Certificate, Aadhaar Card, Identity Proof, Address Proof")
                    .state("All")
                    .officialUrl("http://www.swavlambancard.gov.in/")
                    .category("PERSON_WITH_DISABILITY")
                    .benefits("Unified national identity card offering transport concessions, medical benefits, and custom-fit schemes.")
                    .status("ACTIVE")
                    .verificationRequired(false)
                    .lastVerified(LocalDateTime.now())
                    .build());
        }
    }
}
