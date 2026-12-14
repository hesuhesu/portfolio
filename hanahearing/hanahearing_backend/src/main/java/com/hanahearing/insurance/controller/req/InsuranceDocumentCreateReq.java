package com.hanahearing.insurance.controller.req;

import jakarta.validation.constraints.Pattern;
import lombok.Getter;
import lombok.Setter;

import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

/**
 * 보험서류 생성 요청 DTO
 */
@Getter
@Setter
public class InsuranceDocumentCreateReq {
    @NotNull(message = "가맹점을 입력해 주세요.")
    private Long franchiseId;
    
    @NotNull(message = "판매상품을 선택해 주세요.")
    private Long saleId;
    
    @NotNull(message = "고객을 선택해 주세요.")
    private Long customerId;
    
    @NotNull(message = "판매상품을 선택해 주세요.")
    private Long productId;

    @NotNull(message = "제조사를 선택해 주세요.")
    private Long manufacturerId;

    @NotNull(message = "수급자여부를 선택해 주세요.")
    private Boolean isBeneficiary;

    @Pattern(regexp = "^[DM]$", message = "위임을 선택해 주세요")
    private String delegate; // D:위임, M:본인
    private Long price;
    private Long myCharge;
    private Long delegateAmount;
    @Pattern(regexp = "^[CM]$", message = "처방전을 선택해 주세요")
    private String prescription; // C:센터, M:본인
    @Pattern(regexp = "^[CM]$", message = "검수확인서를 선택해 주세요")
    private String inspection; // C:센터, M:본인
    private String chargeDt;
    private String hasIdCard;
    private String finished = "N"; // Y:완료, N:미완료
    private String delegateChecked = "N"; // Y:확인, N:미확인

    private LocalDate submitDt1;
    private String submitChecked1 = "N";
    private LocalDate submitDt2;
    private String submitChecked2 = "N";
    private LocalDate submitDt3;
    private String submitChecked3 = "N";
    private LocalDate submitDt4;
    private String submitChecked4 = "N";
}