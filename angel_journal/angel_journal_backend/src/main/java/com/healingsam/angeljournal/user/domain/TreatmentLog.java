package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class TreatmentLog {

    private Integer idx;

    private Integer diarylogOid;

    private String treatCd;

    private Integer medicineOid;

    private String treatment;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private Integer registMemoid;

    private Integer updateMemoid;

    @Schema(description = "약품 투여량")
    private BigDecimal medicineQtty;

    private String treatmentDetail;

    private String dbsts;

    private YN handwritingYn;
}