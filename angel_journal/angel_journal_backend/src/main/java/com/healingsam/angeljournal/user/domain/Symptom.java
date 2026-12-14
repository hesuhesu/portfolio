package com.healingsam.angeljournal.user.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class Symptom {
    private Integer oid;

    private Integer schoolOid;

    private String sympCatecode;

    private Integer orderNum;

    private String symptom;

    @Schema(description = "레코드 삭제여부 (A:정상,D:삭제)")
    private String dbsts;

}