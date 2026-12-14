package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class Mytreatment {
    private Integer idx;

    private Integer schoolOid;

    private Integer treatNo;

    private String sympCatcode;

    private String symptom;

    private String treatCd;

    private Integer medicineOid;

    private String treatment;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    @Schema(description = "레코드 삭제여부 (A:정상,D:삭제)")
    private String dbsts;

}