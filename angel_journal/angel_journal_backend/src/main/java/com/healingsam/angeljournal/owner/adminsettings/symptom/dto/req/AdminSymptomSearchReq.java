package com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
@Schema(description = "증상별 집계 검색 요청")
public class AdminSymptomSearchReq {

    @Schema(description = "성별 구분 사용 여부 (true: 남/여/계 3행, false: 전체 1행)", example = "false")
    private Boolean useGender = false;

    @NotBlank(message = "시작 일자는 필수입니다")
    @Pattern(regexp = "^\\d{8}$", message = "시작 일자는 YYYYMMDD 형식이어야 합니다")
    @Schema(description = "시작 일자 (YYYYMMDD)", example = "20250101")
    private String startDate;

    @NotBlank(message = "종료 일자는 필수입니다")
    @Pattern(regexp = "^\\d{8}$", message = "종료 일자는 YYYYMMDD 형식이어야 합니다")
    @Schema(description = "종료 일자 (YYYYMMDD)", example = "20251231")
    private String endDate;

    @Schema(description = "광역지역 (ALL: 전체, 서울특별시, 경기도 등)", example = "ALL")
    private String region = "ALL";

    @Schema(description = "지역 키워드 검색", example = "")
    private String regionKeyword;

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
}
