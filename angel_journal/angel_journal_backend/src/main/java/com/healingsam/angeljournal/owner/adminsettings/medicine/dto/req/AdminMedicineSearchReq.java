package com.healingsam.angeljournal.owner.adminsettings.medicine.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "전국 약품별 이용현황 검색 요청")
public class AdminMedicineSearchReq {

    @NotNull(message = "대상을 선택해주세요.")
    @Schema(description = "대상 목록 (K=유치원, E=초등, M=중등, H=고등, SPECIAL=특수반, TOCARE=요양호, W=교직원, C=산업체)", example = "[\"K\", \"E\"]")
    private List<String> targets;

    @NotNull(message = "성별을 선택해주세요.")
    @Pattern(regexp = "^(M|F|ALL)$", message = "성별은 M, F, ALL 중 하나여야 합니다.")
    @Schema(description = "성별 (M=남성, F=여성, ALL=전체)", example = "ALL")
    private String gender;

    @Schema(description = "약품 OID (null이면 전체)", example = "123")
    private Integer medicineOid;

    @Schema(description = "지역 (region01 기준, null이면 전체)", example = "서울")
    private String region;

    @Schema(description = "지역 키워드 (region01 OR region02 LIKE 검색)", example = "강남")
    private String regionKeyword;

    @NotNull(message = "시작일을 입력해주세요.")
    @Pattern(regexp = "^\\d{8}$", message = "시작일은 YYYYMMDD 형식이어야 합니다.")
    @Schema(description = "시작일 (YYYYMMDD 형식)", example = "20250101")
    private String startDate;

    @NotNull(message = "종료일을 입력해주세요.")
    @Pattern(regexp = "^\\d{8}$", message = "종료일은 YYYYMMDD 형식이어야 합니다.")
    @Schema(description = "종료일 (YYYYMMDD 형식)", example = "20250331")
    private String endDate;

    @NotNull
    private Boolean useGender;

    /**
     * 기간을 정렬하여 항상 startDate <= endDate 순서로 유지
     */
    public void setDateOrder() {
        if (startDate != null && endDate != null && startDate.compareTo(endDate) > 0) {
            String temp = startDate;
            startDate = endDate;
            endDate = temp;
        }
    }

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
