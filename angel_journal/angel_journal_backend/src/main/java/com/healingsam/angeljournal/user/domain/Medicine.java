package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class Medicine {

    private Integer oid;

    private String drugCode;

    private String firmName;

    private String drugName;

    private String abbrName;

    private String sympCatcode;

    private String sympDetailOids;

    private BigDecimal qttyDose;

    private String unitDose;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private Integer registMemoid;

    private Integer updateMemoid;

    private Integer schoolOid;

    @Schema(description = "비고")
    private String memo;

    private String dbsts;

    private BigDecimal qttyDoseTmp;

    private String bang1004ItemOid;

    private String expireDate1;

    private String expireDate2;

    private MedicineType type;

    private String schoolSub;

    private String sympDetailNames;

    public static enum MedicineType {
        DRUG, QUASI;
    }
}