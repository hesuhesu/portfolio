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
public class SymptomLog {
    private Integer idx;

    private Integer diarylogOid;

    private Integer symptomOid;

    private String sympCatcode;

    private String symptom;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private Integer registMemoid;

    private Integer updateMemoid;

    private String dbsts;

    private YN handwritingYn;

}