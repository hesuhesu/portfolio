package com.healingsam.angeljournal.user.diary.log.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.time.LocalDate;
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
public class TreatmentHistoryReq {

    @Schema(description = "환자(교직원 or 학생) oid")
    @NotNull(message = "환자 정보(oid)를 입력해주세요.")
    private Integer patientOid;

//    @Schema(description = "조회 연도 (YYYY)")
//    @NotBlank(message = "조회 연도 입력은 필수입니다.")
//    @Pattern(regexp = RegexPatterns.YEAR, message = "조회 연도는 YYYY 형태여야 합니다.")
//    private String year;

    @Schema(description = "조회 대상 구분(S: 학생, W: 교직원, ES: 외부학생, EP: 기타외부인)")
    @NotNull(message = "조회 대상 구분(S/W) 입력은 필수입니다.")
    private Target target;

    @Getter
    @RequiredArgsConstructor
    public enum Target {
        S("학생"), W("교직원"), EP("기타외부인"), ES("외부학생");

        private final String description;
    }

    @NotNull(message = "학교 정보가 누락되었습니다.")
    private Integer schoolOid;

    private LocalDate startDate;

    private LocalDate endDate;

    private String year;
}
