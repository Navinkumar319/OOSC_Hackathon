package com.nova.dto;

import com.nova.entity.CommunityType;
import com.nova.entity.Role;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AuthResponse {
    private String token;
    private Long id;
    private String name;
    private String email;
    private Role role;
    private String preferredLanguage;
    private CommunityType communityType;
    private String location;
}
