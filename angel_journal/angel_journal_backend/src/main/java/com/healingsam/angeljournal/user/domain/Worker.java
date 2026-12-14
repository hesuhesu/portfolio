package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class Worker {

    private Integer oid;

    private Integer schoolOid;

    @Schema(description = "직원 구분 (T:교원, E:직원/산업체)")
    private String category;

    private String idfyNo;

    private String name;

    private String gender;

    private String tocareYn;

    private String healthMemo;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private Integer registMemoid;

    private Integer updateMemoid;

    @Schema(description = "근무부서")
    private String department;

    private String year;

    private String transferedYn;

    private String transferedDt;

    @Schema(description = "주의 사항")
    private String caution;

    @Schema(description = "0: 담임, 1: 기타")
    private Integer type;
}