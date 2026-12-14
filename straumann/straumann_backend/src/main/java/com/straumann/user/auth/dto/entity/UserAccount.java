package com.straumann.user.auth.dto.entity;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class UserAccount {
    private Long id;
    private String uid;
    private String password;
    private String authCode;
    private LocalDateTime authCodeIssuedTime;
    private Integer role;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Boolean isPasswordInitialized;
}
