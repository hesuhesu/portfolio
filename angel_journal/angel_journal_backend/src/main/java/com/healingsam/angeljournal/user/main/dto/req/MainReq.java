package com.healingsam.angeljournal.user.main.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MainReq {

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "학교 구분(K, E, M , H)")
    private SchoolSubType schoolSub;

    @Schema(description = "일지 oid")
    @NotNull(message = "일지 정보(oid)가 누락되었습니다.")
    private Integer diaryOid;

    @Schema(description = "조회 대상 날짜(yyyy-MM-dd)")
    @NotBlank(message = "조회 대상 날짜를 선택해주세요.")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD, message = "날짜 형식은 yyyy-MM-dd 이어야 합니다.")
    private String date;

}
