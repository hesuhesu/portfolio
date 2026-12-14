package com.straumann.user.auth.dto.entity;

import lombok.Data;

import java.time.LocalDateTime;

@Data
public class Vendor {
    private Long id;
    private String code;
    private String name;
    private String managerId;
    private String representative;
    private String personInChargeName;
    private String contact;
    private String uemail;
    private String typeOfIndustry;
    private String typeOfBusiness;
    private String bizNumber;
    private String city;
    private String street1;
    private String street2;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
