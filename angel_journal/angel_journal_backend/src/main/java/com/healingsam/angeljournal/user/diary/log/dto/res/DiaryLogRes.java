package com.healingsam.angeljournal.user.diary.log.dto.res;

import com.healingsam.angeljournal.user.domain.DiaryLog;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.time.LocalTime;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DiaryLogRes {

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

    private String schoolSub;

    public DiaryLog toEntity() {
        return DiaryLog.builder()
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
            .build();
    }
}

