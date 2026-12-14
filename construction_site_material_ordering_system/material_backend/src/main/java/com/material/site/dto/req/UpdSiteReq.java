package com.material.site.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UpdSiteReq {

    @Schema(description = "현장명", example = "A아파트 3차 공사현장")
    @NotEmpty(message = "현장명을 입력해주세요.")
    private String siteName;

    @Schema(description = "대표 관리자", example = "홍길동, 김철수")
    @NotEmpty(message = "대표 관리자를 입력해주세요.")
    private String managers;

    @Schema(description = "우편번호(선택값)", example = "06789")
    private String zipcode;

    @Schema(description = "주소(선택값)", example = "서울시 강남구 삼성동 123")
    private String address;

    @Schema(description = "상세 주소(선택값)", example = "301동 1203호")
    private String addressDetail;

    @Schema(description = "비고(선택값)", example = "현장 창고 2개 운영 중")
    private String description;
}
