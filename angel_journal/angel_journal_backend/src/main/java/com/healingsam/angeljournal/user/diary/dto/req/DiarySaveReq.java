package com.healingsam.angeljournal.user.diary.dto.req;

import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class DiarySaveReq {

    @Schema(description = "학교 oid")
    @NotNull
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

    @Schema(hidden = true)
    private String memo1;

    @Schema(hidden = true)
    private String memo2;

    @Schema(hidden = true)
    private String memo3;

    @Schema(hidden = true)
    private String memo4;
}
