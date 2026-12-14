package com.healingsam.angeljournal.user.diary.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DiaryRes {

    @Schema(description = "날짜 (yyyy-MM-dd")
    private String date;

    @Schema(description = "유저 oid")
    private Integer memberOid;

    @Schema(description = "상단 메모 배너1 내용")
    private String memo1;

    @Schema(description = "상단 메모 배너2 내용")
    private String memo2;

    @Schema(description = "상단 메모 배너3 내용")
    private String memo3;

    @Schema(description = "상단 메모 배너4 내용")
    private String memo4;

    @Schema(description = "일지 oid")
    private Integer diaryOid;

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    @Schema(description = "학교 구분 (E, K, M, H)")
    private String schoolSub;

    @Schema(description = "날씨")
    private String weather;

    @Schema(description = "상단 메모 제목 내용")
    private String memo1Name;

    @Schema(description = "상단 메모 제목 내용")
    private String memo2Name;

    @Schema(description = "상단 메모 제목 내용")
    private String memo3Name;

    @Schema(description = "상단 메모 제목 내용")
    private String memo4Name;
}
