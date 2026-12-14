package com.straumann.user.auth.dto.entity;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class SalesUser {
    private Long id;
    private String sgrpCode;
    private String name;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
