package com.healingsam.angeljournal.user.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class Student {

    @Schema(description = "학생 oid")
    private Integer oid;

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    @Schema(description = "학교 병설 구분(A, K E, M, H)")
    private String schoolSub;

    private String year;

    private String grade;

    @JsonProperty("class")
    private String className;

    private String stdNo;

    private String name;

    private String gender;

    private String tocareYn;

    private String specialYn;

    private String healthMemo;

    private String memo2;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private Integer registMemoid;

    private Integer updateMemoid;

    @Schema(description = "나이스시스템 학생구분번호")
    private String stdidfyNo;

    private String transferedYn;

    private String transferedDt;

    @Schema(description = "주의 사항")
    private String caution;

    @Schema(description = "증상 및 처지 기록 수(합)", hidden = true)
    private int symptomTreatmentCount;

    // 일괄등록 시 표시용
    @Schema(hidden = true)
    private Boolean lts;
}