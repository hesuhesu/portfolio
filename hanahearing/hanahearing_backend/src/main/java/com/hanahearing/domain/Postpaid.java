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
public class Postpaid {
    private Long postpaidId;
    private Integer franchiseId;
    private Long repairId;
    private Long amount;
    private String paymentStatus;
    private LocalDateTime paymentAt;
}
