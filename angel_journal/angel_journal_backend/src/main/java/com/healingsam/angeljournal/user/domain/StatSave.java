package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class StatSave {
    private Integer idx;

    private Integer schoolOid;

    private String schoolSub;

    private String year;

    private String month;

    private String gender;

    private String sympCatcode;

    @Schema(description = "학생/교직원 구분 (S,W)")
    private String flag;

    private Integer statCnt;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private Integer registMemoid;

    private Integer updateMemoid;

}