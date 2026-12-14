package com.hanahearing.customer.dto.memo;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;

import java.time.LocalDate;

@Data
@Builder
@AllArgsConstructor
@RequiredArgsConstructor
public class GetMemosReq {
    private Long customerId;
    private Long franchiseId;
    private LocalDate startDate;
    private LocalDate endDate;
    private String keyword;
}
