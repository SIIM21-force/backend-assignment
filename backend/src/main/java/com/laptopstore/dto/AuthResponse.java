package com.laptopstore.dto;

import com.laptopstore.model.User;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {

    private Long id;
    private String email;
    private String role;
    private String token;
    private String message;

    public AuthResponse(User user, String token) {
        this.id = user.getId();
        this.email = user.getEmail();
        this.role = user.getRole().toString();
        this.token = token;
        this.message = "Authentication successful";
    }
}
