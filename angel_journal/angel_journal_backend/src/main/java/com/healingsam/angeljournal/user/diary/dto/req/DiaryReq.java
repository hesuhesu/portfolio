package com.healingsam.angeljournal.user.diary.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DiaryReq {

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;
    @Schema(description = "조회 날짜 (yyyy-MM-dd)")
    @NotNull(message = "조회 날짜가 누락되었습니다.")
    private String date;
    @Schema(description = "학교 구분(K, E, M ,H)")
    private String schoolSub;
}
