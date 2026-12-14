package com.hanahearing.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Purchase {
    private Long purchaseId;
    private Integer franchiseId;
    private String purchaseName; // 매입명
    private Integer purchaseType;
    private String content; // 매입 내용
    private Long totalAmount;
    private LocalDate occurredAt;
    private Integer registeredBy;
    private LocalDateTime createdAt;
    private Long ordersId;
    private Long returnsId;
}
