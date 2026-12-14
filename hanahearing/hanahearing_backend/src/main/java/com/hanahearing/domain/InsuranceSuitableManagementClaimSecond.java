package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


/**
 * 적합관리급여청구서 2차
 * 보청기 장치 적합관리 급여지급 청구를 위한 상세 정보를 저장합니다.
 * 12개 섹션으로 구성되어 있습니다:
 * 1. 급여를 받은 사람 (form1)
 * 2. 보청기 정보 (form2)
 * 3. 적합관리 제공업소 (form3)
 * 4. 적합관리 차수 (form4)
 * 5. 적합관리 업소 변경 (form5)
 * 6. 적합관리일자 4회분 (form6)
 * 7. 적합관리 서비스 내용 4가지 (form7)
 * 8. 서비스 금액 (form8)
 * 9. 본인부담액 (form9)
 * 10. 청구금액 (form10)
 * 11. 수령계좌 (form11)
 * 12. 청구인 (form12)
 */

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class InsuranceSuitableManagementClaimSecond extends InsuranceSuitableManagementClaimBase {

    @Schema(description = "적합관리급여청구서 2차 ID")
    private Long insuranceSuitableManagementClaimSecondId;
}