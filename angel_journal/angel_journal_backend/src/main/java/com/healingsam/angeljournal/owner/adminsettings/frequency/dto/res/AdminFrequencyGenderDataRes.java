package com.healingsam.angeljournal.owner.adminsettings.frequency.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 성별별 약품 사용 데이터 응답 DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "성별별 약품 사용 데이터")
public class AdminFrequencyGenderDataRes {

    @Schema(description = "성별 (M:남, F:여, 계:전체)", example = "M")
    private String gender;

    @Schema(description = "유치원 약품 사용 횟수", example = "15")
    private Integer K;

    @Schema(description = "초등학교 약품 사용 횟수", example = "32")
    private Integer E;

    @Schema(description = "중학교 약품 사용 횟수", example = "28")
    private Integer M;

    @Schema(description = "고등학교 약품 사용 횟수", example = "41")
    private Integer H;

    @Schema(description = "합계", example = "116")
    private Integer total;

    /**
     * 모든 학교급 값을 0으로 초기화
     */
    public static AdminFrequencyGenderDataRes initialize(String gender) {
        return AdminFrequencyGenderDataRes.builder()
                .gender(gender)
                .K(0)
                .E(0)
                .M(0)
                .H(0)
                .total(0)
                .build();
    }

    /**
     * 합계 계산
     */
    public void calculateTotal() {
        this.total = (K != null ? K : 0) +
                (E != null ? E : 0) +
                (M != null ? M : 0) +
                (H != null ? H : 0);
    }
}
