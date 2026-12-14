package com.healingsam.angeljournal.owner.adminsettings.treatment.dto.req;

import com.healingsam.angeljournal.owner.adminsettings.treatment.enums.TreatmentCategoryType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 기간별 처치 누적 집계 검색 요청 DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AdminTreatmentSearchReq {

    @NotBlank(message = "시작 일자는 필수입니다")
    @Pattern(regexp = "^\\d{8}$", message = "시작 일자는 YYYYMMDD 형식이어야 합니다")
    @Schema(description = "시작 일자 (YYYYMMDD)", example = "20250101")
    private String startDate;

    @NotBlank(message = "종료 일자는 필수입니다")
    @Pattern(regexp = "^\\d{8}$", message = "종료 일자는 YYYYMMDD 형식이어야 합니다")
    @Schema(description = "종료 일자 (YYYYMMDD)", example = "20251231")
    private String endDate;

    @Schema(description = "분류 (ALL=전체, DRUG=의약품, QUASI=의약외품)", example = "ALL")
    private TreatmentCategoryType category = TreatmentCategoryType.ALL;

    /**
     * 날짜 순서를 자동으로 정렬 (startDate > endDate인 경우 스왑)
     */
    public void setDateOrder() {
        if (startDate != null && endDate != null && startDate.compareTo(endDate) > 0) {
            String temp = startDate;
            startDate = endDate;
            endDate = temp;
        }
    }

    /**
     * YYYYMMDD 형식의 날짜를 MySQL DATE 형식 (YYYY-MM-DD)으로 변환
     */
    public String getStartDateFormatted() {
        if (startDate == null) return null;
        return startDate.substring(0, 4) + "-" + startDate.substring(4, 6) + "-" + startDate.substring(6, 8);
    }

    /**
     * YYYYMMDD 형식의 날짜를 MySQL DATE 형식 (YYYY-MM-DD)으로 변환
     */
    public String getEndDateFormatted() {
        if (endDate == null) return null;
        return endDate.substring(0, 4) + "-" + endDate.substring(4, 6) + "-" + endDate.substring(6, 8);
    }
}
