package com.healingsam.angeljournal.user.diary.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DiaryLogReq {

    @Schema(description = "일지 oid")
    @NotNull(message = "일지 정보(oid)가 누락되었습니다.")
    private Integer diaryOid;

    @Schema(description = "정렬 기준(기본 null)")
    private Order orderBy;

    @Getter
    @RequiredArgsConstructor
    static enum Order {
        ASC, DESC
    }
}
