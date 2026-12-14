package com.healingsam.angeljournal.user.diary.log.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SearchRowReq {

    @Schema(description = "환자(교직원 or 학생) oid")
    @NotNull(message = "환자 정보(oid)를 입력해주세요.")
    private Integer patientOid;

    @Schema(description = "조회 일자 (YYYY-MM-DD)")
    @NotBlank(message = "조회 일자는 필수입니다.")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD, message = "조회 일자는 YYYY-MM-DD 형태여야 합니다.")
    private String date;
}
