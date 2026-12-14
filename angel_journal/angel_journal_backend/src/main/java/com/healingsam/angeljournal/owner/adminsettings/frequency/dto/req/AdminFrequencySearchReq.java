package com.healingsam.angeljournal.owner.adminsettings.frequency.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 다빈도 약품현황 검색 요청 DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "다빈도 약품현황 검색 요청")
public class AdminFrequencySearchReq {

    @NotEmpty(message = "대상을 최소 1개 이상 선택해주세요.")
    @Schema(description = "대상 목록 (K:유치원, E:초등, M:중등, H:고등)",
            example = "[\"K\", \"E\", \"M\", \"H\"]",
            required = true)
    private List<String> targets;

    @NotNull(message = "성별을 선택해주세요.")
    @Pattern(regexp = "^(M|F|ALL)$", message = "성별은 M, F, ALL 중 하나여야 합니다.")
    @Schema(description = "성별 (M=남성, F=여성, ALL=전체)", example = "ALL", required = true)
    private String gender;

    @Schema(description = "지역 (정확 매치, region01)", example = "11", required = false)
    private String region;

    @Schema(description = "지역 검색 키워드 (LIKE 검색)", example = "서울", required = false)
    private String regionKeyword;

    @NotNull(message = "시작일을 입력해주세요.")
    @Pattern(regexp = "^\\d{8}$", message = "시작일은 YYYYMMDD 형식이어야 합니다.")
    @Schema(description = "시작일 (YYYYMMDD)", example = "20250101", required = true)
    private String startDate;

    @NotNull(message = "종료일을 입력해주세요.")
    @Pattern(regexp = "^\\d{8}$", message = "종료일은 YYYYMMDD 형식이어야 합니다.")
    @Schema(description = "종료일 (YYYYMMDD)", example = "20250331", required = true)
    private String endDate;

    @NotNull
    private Boolean useGender;

    /**
     * 성별 구분 사용 여부 반환
     * gender가 "ALL"이 아니면 성별 구분 사용
     *
     * @return true: 성별 구분 O (M 또는 F), false: 성별 구분 X (ALL)
     */
    public boolean isGenderSpecific() {
        return !"ALL".equals(this.gender);
    }
}
