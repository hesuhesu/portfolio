package com.healingsam.angeljournal.user.statistics.category.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 성별 카운트 (details 맵의 값)
 *
 * 프론트엔드에서 계통 또는 증상을 선택했을 때
 * 남녀계로 분류된 건수를 표시
 *
 * 사용 예:
 * details["1-1"]["A"] = {male: 5, female: 3, total: 8}  (외상 카테고리)
 * details["1-1"]["A-001"] = {male: 3, female: 2, total: 5}  (타박상 증상)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GenderCount {

    @Schema(description = "남학생 건수")
    private Integer male;

    @Schema(description = "여학생 건수")
    private Integer female;

    @Schema(description = "합계 (남 + 여)")
    private Integer total;
}
