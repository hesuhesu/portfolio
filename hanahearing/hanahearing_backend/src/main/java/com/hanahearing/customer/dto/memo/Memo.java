package com.hanahearing.customer.dto.memo;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@RequiredArgsConstructor
@Builder
public class Memo {
    private Long memoId;
    private LocalDate date;
    private String memo;
    private Long customerId;
    private String customerName;
    private LocalDateTime createdAt;
    private Long managerId;
    private String managerName;
    private Long franchiseId;
    private String franchiseName;
    private Boolean isCheck;
}
