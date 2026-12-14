package com.healingsam.angeljournal.user.diary.log.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class DiaryLogHistoryTreatmentReq {

    @Schema(description = "복사 할 diaryLog oid")
    @NotNull
    private Integer sourceDiaryLogOid;

    @Schema(description = "복사 될 diaryLog oid")
    @NotNull
    private Integer targetDiaryLogOid;
}
