package com.healingsam.angeljournal.user.diary.log.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DiaryLogRollbackReq {

    @Schema(description = "유저 oid")
    @NotNull(message = "유저 정보(oid)가 누락되었습니다.")
    private Integer memberOid;

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "일지 oid")
    @NotNull(message = "일지 정보(oid)가 누락되었습니다.")
    private Integer diaryOid;
}
