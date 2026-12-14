package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class LoginStatMem {
    private Integer idx;

    private Integer year;

    private Integer month;

    private Integer date;

    private LocalDate statdate;

    private String region01;

    private String region02;

    private String gender;

    private Integer cnt;

}