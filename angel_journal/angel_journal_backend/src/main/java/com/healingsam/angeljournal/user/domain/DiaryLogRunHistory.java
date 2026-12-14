package com.healingsam.angeljournal.user.domain;

import com.healingsam.angeljournal.user.diary.log.enums.RunHistoryType;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DiaryLogRunHistory {

    @Schema(description = "PK")
    private Long oid;

    @Schema(description = "diary_lod oid")
    private Integer diaryLogOid;

    @Schema(description = "유저 oid")
    private Integer memberOid;

    @Schema(description = "실행 전 관련 oid")
    private Integer beforeOid;

    @Schema(description = "실행 후 관련 oid")
    private Integer afterOid;

    @Schema(description = "실행 전 데이터 내용")
    private String beforeData;

    @Schema(description = "실행 후 데이터 내용")
    private String afterData;

    @Schema(description = "실행 타입")
    private RunHistoryType type;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

}