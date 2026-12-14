package com.hanahearing.insurance.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class InsuranceDocumentDTO {
    private Long insuranceDocumentId;
    private String delegate; // 위임 D:위임, M:본인
    private Long price; // 금액
    private Long myCharge; // 본인부담금
    private Long delegateAmount; // 위임금액 =price-myCharge
    private Boolean isBeneficiary; // 수급자여부
    private String prescription; // 처방전 C:센터, M:본인
    private String inspection; // 검수확인서 C:센터, M:본인
    private String chargeDt; // 청구일
    private String hasIdCard; // 신분증 보유
    private String finished = "N"; // 작성완료 Y:완료, N:미완료
    private String delegateChecked = "N"; // 위임액 입금확인 Y:확인, N:미확인
    private Long dDayM; // 내구연한 월 buyDate의 5년 뒤까지 남은 월, 5년이 넘으면 마이너스(-)표시
    private Long dDayD; // 내구연한 일 buyDate의 5년 뒤까지 남은 일, 5년이 넘으면 마이너스(-)표시
    private Boolean isDeleted = false;

    private LocalDate submitDt1; // 1차 적합 제출일
    private String submitChecked1; // 1차 적합 입금 확인 Y:확인, N:미확인
    private LocalDate submitDt2; // 2차 적합 제출일
    private String submitChecked2; // 2차 적합 입금 확인 Y:확인, N:미확인
    private LocalDate submitDt3; // 3차 적합 제출일
    private String submitChecked3; // 3차 적합 입금 확인 Y:확인, N:미확인
    private LocalDate submitDt4; // 4차 적합 제출일
    private String submitChecked4; // 4차 적합 입금 확인 Y:확인, N:미확인

    /** 목록 조인: 출력 로그 최초 등록일시(created_at). 최종 출력은 insurance_document_print_log.printed_at */
    private String stdContractTxt;
    /** 목록 조인: 출력 로그 최초 등록일시(created_at). 최종 출력은 insurance_document_print_log.printed_at */
    private String payBillTxt;
    /** 목록 조인: 표준계약서 계약일(insurance_standard_contract.contract_dt, YYYY-MM-DD) */
    private String standardContractDt;

    @Schema(description = "1차 적합차수 신청 상태 - 조건미달|작성가능|yyyy-MM-dd HH:mm")
    private String txt1;

    @Schema(description = "2차 적합차수 신청 상태 - 조건미달|작성가능|yyyy-MM-dd HH:mm")
    private String txt2;

    @Schema(description = "3차 적합차수 신청 상태 - 조건미달|작성가능|yyyy-MM-dd HH:mm")
    private String txt3;

    @Schema(description = "4차 적합차수 신청 상태 - 조건미달|작성가능|yyyy-MM-dd HH:mm")
    private String txt4;

    // 진행률 0부터 4까지
    // 입금완료된 제일 높은 차수 표시
    private Integer progress;

    // franchise table
    private Long franchiseId; // 가맹점
    private String centerName; // 가맹점 센터명

    // sale table
    private Long saleId;
    private LocalDate saleDate; // sale.sale_date 판매=구매

    // customer table
    private Long customerId;
    private String customerName; // customer.name
    private String customerBirth; // customer.birth
    private String customerAlias; // customer.alias

    // product table
    private Long productId;
    private Boolean canSubsidy;
    private String productName;
    private String productCode;
    private Long categoryId;

    // manufacture table
    private Long manufacturerId;
    private String manufacturerName;
    
    /**
     * 모든 계산 필드를 한번에 처리하는 메서드
     * - 내구연한 계산
     * - progress 계산
     * - 적합관리 신청 상태 계산
     */
    public void calculateFields() {
        LocalDate today = LocalDate.now();
        calculateDurability(today);
        calculateProgress();
        calculateFittingOrderStatus(today);
    }
    
    /**
     * 내구연한 계산 (판매일로부터 5년까지 남은 기간)
     * @param today 오늘 날짜
     */
    private void calculateDurability(LocalDate today) {
        if (this.saleDate != null) {
            LocalDate durabilityEndDate = this.saleDate.plusYears(5);
            long monthsBetween = ChronoUnit.MONTHS.between(today, durabilityEndDate);
            long daysBetween = ChronoUnit.DAYS.between(today, durabilityEndDate);
            
            this.dDayM = monthsBetween;
            this.dDayD = daysBetween;
        }
    }
    
    /**
     * progress 계산 (입금 완료된 제일 높은 차수)
     */
    private void calculateProgress() {
        int progressValue = 0;
        
        if ("Y".equals(this.submitChecked1)) {
            progressValue = 1;
        }
        if ("Y".equals(this.submitChecked2)) {
            progressValue = 2;
        }
        if ("Y".equals(this.submitChecked3)) {
            progressValue = 3;
        }
        if ("Y".equals(this.submitChecked4)) {
            progressValue = 4;
        }
        
        this.progress = progressValue;
    }
    
    /**
     * 적합관리 신청 가능 상태 계산
     * - 1차: 판매일로부터 1년 후 작성 가능
     * - 2차~4차: 판매일로부터 각각 2년, 3년, 4년 후 작성 가능 (이전 차수 제출 여부와 무관)
     * @param today 오늘 날짜
     */
    private void calculateFittingOrderStatus(LocalDate today) {
        // InsuranceDeviceSearchRes와 동일한 로직 사용
        this.txt1 = calculateTxtStatus(1, this.submitDt1, this.submitChecked1,
                null, null, this.saleDate, today);
        this.txt2 = calculateTxtStatus(2, this.submitDt2, this.submitChecked2,
                this.submitDt1, this.submitChecked1, this.saleDate, today);
        this.txt3 = calculateTxtStatus(3, this.submitDt3, this.submitChecked3,
                this.submitDt2, this.submitChecked2, this.saleDate, today);
        this.txt4 = calculateTxtStatus(4, this.submitDt4, this.submitChecked4,
                this.submitDt3, this.submitChecked3, this.saleDate, today);
    }
    
    /**
     * 각 차수별 신청 상태 텍스트 계산
     * InsuranceDeviceSearchRes의 calculateTxtStatus와 동일한 로직
     */
    private String calculateTxtStatus(int orderNum, LocalDate submitDt, String submitChecked,
                                     LocalDate prevSubmitDt, String prevSubmitChecked,
                                     LocalDate saleDate, LocalDate today) {
        // 판매일이 없으면 모두 조건미달
        if (saleDate == null) {
            return "조건미달";
        }
        
        // 내구연한 (판매일로부터 5년)
        LocalDate durabilityEndDate = saleDate.plusYears(5);
        
        // 이미 제출된 경우
        if (submitDt != null) {
            if ("Y".equals(submitChecked)) {
                // 제출 및 입금 확인 완료
                return submitDt.toString();
            } else {
                // 제출했지만 입금 미확인 - 아직 작성가능 상태
                return "작성가능";
            }
        }
        
        // 차수별 신청 가능 시작일 계산 (판매일로부터 계산)
        // 모든 차수는 판매일로부터 계산, 이전 차수 제출 여부와 무관
        // 1차: 판매일로부터 1년 후
        // 2차: 판매일로부터 2년 후  
        // 3차: 판매일로부터 3년 후
        // 4차: 판매일로부터 4년 후
        LocalDate eligibleStartDate = saleDate.plusYears(orderNum);
        
        // 신청 가능 기간 체크
        if (today.isBefore(eligibleStartDate)) {
            return "조건미달"; // 아직 신청 기간 전
        }
        
        if (today.isAfter(durabilityEndDate)) {
            return "조건미달"; // 내구연한 초과
        }
        
        // 신청 가능
        return "작성가능";
    }
}
