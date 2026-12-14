package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.user.diary.log.dto.res.DiaryLogRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.math.BigDecimal;
import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class DiaryLog {

    private Integer oid;

    private Integer diaryOid;

    private String flag;

    private Integer patientOid;

    private String lTime;

    private String treater;

    private LocalDateTime registDt;

    private LocalDateTime updateDt;

    private Integer registMemoid;

    private Integer updateMemoid;

    private String dbsts;

    @Schema(description = "퇴실 시간")
    private String exitTime;


    public DiaryLogRes toRes(String schoolSub) {
        return DiaryLogRes.builder()
            .oid(this.oid)
            .diaryOid(this.diaryOid)
            .flag(this.flag)
            .patientOid(this.patientOid)
            .lTime(this.lTime)
            .treater(this.treater)
            .registDt(this.registDt)
            .updateDt(this.updateDt)
            .registMemoid(this.registMemoid)
            .updateMemoid(this.updateMemoid)
            .dbsts(this.dbsts)
            .exitTime(this.exitTime)
            .schoolSub(schoolSub)
            .build();
    }

}