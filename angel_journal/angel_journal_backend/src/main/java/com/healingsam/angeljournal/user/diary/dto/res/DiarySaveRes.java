package com.healingsam.angeljournal.user.diary.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DiarySaveRes {

    @Schema(description = "일지 oid")
    private Integer diaryOid;

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    @Schema(description = "유저 oid")
    private Integer memberOid;

    @Schema(description = "저장 날짜 (yyyy-MM-dd)")
    @NotNull(message = "저장 날짜가 누락되었습니다.")
    private String date;

    @Schema(description = "날씨 (일단 null로 저장)")
    private String weather;

    @Schema(description = "학교 구분 (K, E, M ,H)")
    private String schoolSub;

    private String memo1;

    private String memo2;

    private String memo3;

    private String memo4;

    private String memo1Name;
    private String memo2Name;
    private String memo3Name;
    private String memo4Name;
}
