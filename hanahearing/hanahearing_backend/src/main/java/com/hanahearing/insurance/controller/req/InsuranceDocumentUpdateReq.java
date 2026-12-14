package com.hanahearing.insurance.controller.req;

import lombok.Getter;
import lombok.Setter;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

/**
 * 보험서류 개별 수정 요청 DTO
 */
@Getter
@Setter
public class InsuranceDocumentUpdateReq {
    
    @NotNull(message = "보험서류 ID는 필수입니다")
    private Long insuranceDocumentId;
    
    // 수정 가능한 필드들
//    @Pattern(regexp = "^[DM]$", message = "위임 구분은 D(위임) 또는 M(본인)만 가능합니다")
    private String delegate;

//    @NotNull(message = "판매상품을 선택해 주세요.")
    private Long productId;

//    @NotNull(message = "제조사를 선택해 주세요.")
    private Long manufacturerId;

//    @NotNull(message = "가맹점을 입력해 주세요.")
    private Long franchiseId;

//    @NotNull(message = "고객을 선택해 주세요.")
    private Long customerId;

//    @NotNull(message = "판매상품을 선택해 주세요.")
    private Long saleId;

//    @PositiveOrZero(message = "금액은 0 이상이어야 합니다")
    private Long price;
    
//    @PositiveOrZero(message = "본인부담금은 0 이상이어야 합니다")
    private Long myCharge;

    private Boolean isBeneficiary;
    
//    @Pattern(regexp = "^[CM]$", message = "처방전은 C(센터) 또는 M(본인)만 가능합니다")
    private String prescription;
    
//    @Pattern(regexp = "^[CM]$", message = "검수확인서는 C(센터) 또는 M(본인)만 가능합니다")
    private String inspection;

//    @Size(max = 10, message = "청구일은 최대 10자입니다")
//    @Pattern(regexp = "^(\\d{4}-\\d{2}-\\d{2})?$", message = "청구일은 YYYY-MM-DD 형식이어야 합니다")
    private String chargeDt;
    
    private String hasIdCard;
    
//    @Pattern(regexp = "^[YN]$", message = "작성완료는 Y(완료) 또는 N(미완료)만 가능합니다")
    private String finished;
    
    private String delegateChecked;
    
//    @Pattern(regexp = "^[YN]?$", message = "1차 적합 입금 확인은 Y(확인) 또는 N(미확인)만 가능합니다")
    private String submitChecked1;
    
//    @Pattern(regexp = "^[YN]?$", message = "2차 적합 입금 확인은 Y(확인) 또는 N(미확인)만 가능합니다")
    private String submitChecked2;
    
//    @Pattern(regexp = "^[YN]?$", message = "3차 적합 입금 확인은 Y(확인) 또는 N(미확인)만 가능합니다")
    private String submitChecked3;
    
//    @Pattern(regexp = "^[YN]?$", message = "4차 적합 입금 확인은 Y(확인) 또는 N(미확인)만 가능합니다")
    private String submitChecked4;
    
    private LocalDate submitDt1; // 1차 적합 제출일
    private LocalDate submitDt2; // 2차 적합 제출일
    private LocalDate submitDt3; // 3차 적합 제출일
    private LocalDate submitDt4; // 4차 적합 제출일
}