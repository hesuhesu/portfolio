package com.hanahearing.insurance.accessory.controller.req;

import com.hanahearing.common.utils.StringProcessingUtils;
import com.hanahearing.domain.InsurancePaymentClaim;
import com.hanahearing.domain.InsurancePaymentClaim.AccountType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Pattern;
import java.math.BigDecimal;
import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PaymentClaimReq {

    @Schema(description = "급여를 받을 사람 정보")
    private Recipient1 recipient;

    @Schema(description = "보조기기 정보")
    private AssistiveDevice assistiveDevice;

    @Schema(description = "청구인 정보 (급여를 받을 사람 외 가족/판매업자)")
    private Claimant claimant;

    @Schema(description = "구입처 정보")
    private PurchaseInfo purchaseInfo;

    @Schema(description = "기준액1")
    private String standardAmount1;
    @Schema(description = "기준액2")
    private String standardAmount2;
    @Schema(description = "기준액3")
    private String standardAmount3;
    @Schema(description = "기준액4")
    private String standardAmount4;
    
    @Schema(description = "고시금액1")
    private String notifiedAmount1;
    @Schema(description = "고시금액2")
    private String notifiedAmount2;
    @Schema(description = "고시금액3")
    private String notifiedAmount3;
    @Schema(description = "고시금액4")
    private String notifiedAmount4;
    
    @Schema(description = "실구입금액1")
    private String actualPurchaseAmount1;
    @Schema(description = "실구입금액2")
    private String actualPurchaseAmount2;
    @Schema(description = "실구입금액3")
    private String actualPurchaseAmount3;
    @Schema(description = "실구입금액4")
    private String actualPurchaseAmount4;
    
    @Schema(description = "본인부담액1")
    private String selfPaymentAmount1;
    @Schema(description = "본인부담액2")
    private String selfPaymentAmount2;
    @Schema(description = "본인부담액3")
    private String selfPaymentAmount3;
    @Schema(description = "본인부담액4")
    private String selfPaymentAmount4;
    
    @Schema(description = "청구금액1")
    private String claimAmount1;
    @Schema(description = "청구금액2")
    private String claimAmount2;
    @Schema(description = "청구금액3")
    private String claimAmount3;
    @Schema(description = "청구금액4")
    private String claimAmount4;

    @Schema(description = "")
    private String form11Name;
    @Schema(description = "")
    private String form11Jumin;
    @Schema(description = "")
    private String form11Relation;
    @Schema(description = "")
    private String form11Phone;



    @Schema(description = "수령계좌 정보")
    private BankAccount bankAccount;

    @Schema(description = "계약 연도")
    private String contractYear;

    @Schema(description = "계약 월")
    private String contractMonth;

    @Schema(description = "계약 일")
    private String contractDay;

    @Data
    @Schema(description = "급여를 받을 사람")
    private static class Recipient1 {

        @Schema(description = "성명")
        private String name;

        @Schema(description = "주민등록번호")
        private String jumin;

        @Schema(description = "자택 휴대전화 ( - 포함)")
        @Pattern(regexp = "^\\d{2,3}-\\d{3,4}-\\d{4}$", message = "전화번호는 하이픈(-)을 포함해야 합니다.")
        private String homePhoneNumber;

        @Schema(description = "휴대전화 (- 포함)")
        @Pattern(regexp = "^\\d{2,3}-\\d{3,4}-\\d{4}$", message = "전화번호는 하이픈(-)을 포함해야 합니다.")
        private String mobilePhoneNumber;

        @Schema(description = "장애명")
        private String disabilityName;

        @Schema(description = "장애정도 - 0: 없음, 1: 경증, 2: 중증")
        private String disabilityDegree;
    }

    @Data
    @Schema(description = "보조기기")
    public static class AssistiveDevice {

        @Schema(description = "명칭")
        private String name;

        @Schema(description = "구입일")
        private String purchaseDate;

        @Schema(description = "모델명")
        private String modelName;

        @Schema(description = "제조(수입)업소명")
        private String manufacturer;

        @Schema(description = "제조일")
        private String manufactureDate;

        @Schema(description = "제품제조번호")
        private String productSerialNo;

        @Schema(description = "표준코드")
        private String standardCode;
    }

    @Data
    @Schema(name = "PaymentClaimant", description = "청구인 (가족/판매업자) - family 또는 seller 중 하나만 입력")
    public static class Claimant {

        @Schema(description = "가족 정보 (판매업자가 아닌 경우)", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
        private Family family;

        @Schema(description = "판매업자 정보 (가족이 아닌 경우)", requiredMode = Schema.RequiredMode.NOT_REQUIRED)
        private Seller seller;
    }


    @Data
    @Schema(description = "가족 청구인")
    public static class Family {

        @Schema(description = "성명")
        private String name;

        @Schema(description = "주민등록번호")
        private String jumin;

        @Schema(description = "관계")
        private String relation;

        @Schema(description = "자택 전화번호( - 포함)")
        @Pattern(regexp = "^\\d{2,3}-\\d{3,4}-\\d{4}$", message = "전화번호는 하이픈(-)을 포함해야 합니다.")
        private String homePhoneNumber;

        @Schema(description = "휴대전화 ( - 포함)")
        @Pattern(regexp = "^\\d{2,3}-\\d{3,4}-\\d{4}$", message = "전화번호는 하이픈(-)을 포함해야 합니다.")
        private String mobilePhoneNumber;
    }

    @Data
    @Schema(description = "판매업자 청구인")
    public static class Seller {

        @Schema(description = "상호")
        private String companyName;

        @Schema(description = "사업자번호")
        private String businessNo;

        @Schema(description = "대표자")
        private String representative;

        @Schema(description = "연락처 ( - 포함)")
        @Pattern(regexp = "^\\d{2,3}-\\d{3,4}-\\d{4}$", message = "전화번호는 하이픈(-)을 포함해야 합니다.")
        private String phoneNumber;

        @Schema(description = "휴대전화 ( - 포함)")
        @Pattern(regexp = "^\\d{2,3}-\\d{3,4}-\\d{4}$", message = "전화번호는 하이픈(-)을 포함해야 합니다.")
        private String mobilePhoneNumber;

        @Schema(description = "청구인 이름")
        private String name;

        @Schema(description = "청구인 주민번호")
        private String jumin;
    }

    @Data
    @Schema(description = "구입처")
    public static class PurchaseInfo {

        @Schema(description = "상호")
        private String companyName;

        @Schema(description = "대표자")
        private String representative;

        @Schema(description = "사업자번호")
        private String businessNo;

        @Schema(description = "전화번호 ( - 포함)")
        @Pattern(regexp = "^\\d{2,3}-\\d{3,4}-\\d{4}$", message = "전화번호는 하이픈(-)을 포함해야 합니다.")
        private String phoneNumber;

        @Schema(description = "주소")
        private String address;
    }

    @Data
    @Schema(name="ClaimBankAccount", description = "수령계좌")
    public static class BankAccount {

        @Schema(description = "계좌종류")
        private AccountType accountType;

        @Schema(description = "금융기관명")
        private String bankName;

        @Schema(description = "계좌번호")
        private String accountNo;

        @Schema(description = "예금주")
        private String accountHolder;

        @Schema(description = "주민번호 또는 사업자번호")
        private String juminOrBusinessNo;
    }

    public void mapRequestToEntity(InsurancePaymentClaim entity) {

        if (recipient != null) {
            if (!StringProcessingUtils.isBlankOrNull(recipient.getName())) entity.setForm1Name(recipient.getName());
            if (!StringProcessingUtils.isBlankOrNull(recipient.getJumin())) entity.setForm1Jumin(recipient.getJumin());
            if (!StringProcessingUtils.isBlankOrNull(recipient.getHomePhoneNumber())) entity.setForm1Tel(recipient.getHomePhoneNumber());
            if (!StringProcessingUtils.isBlankOrNull(recipient.getMobilePhoneNumber())) entity.setForm1Phone(recipient.getMobilePhoneNumber());
            if (!StringProcessingUtils.isBlankOrNull(recipient.getDisabilityName())) entity.setForm1Disable(recipient.getDisabilityName());
            if (recipient.getDisabilityDegree() != null) entity.setForm1DisableDegree(recipient.getDisabilityDegree());
        }

        if (assistiveDevice != null) {
            if (!StringProcessingUtils.isBlankOrNull(assistiveDevice.getName())) entity.setForm2Name(assistiveDevice.getName());
            if (!StringProcessingUtils.isBlankOrNull(assistiveDevice.getPurchaseDate())) entity.setForm2BuyDt(assistiveDevice.getPurchaseDate());
            if (!StringProcessingUtils.isBlankOrNull(assistiveDevice.getModelName())) entity.setForm2Model(assistiveDevice.getModelName());
            if (!StringProcessingUtils.isBlankOrNull(assistiveDevice.getManufacturer())) entity.setForm2Company(assistiveDevice.getManufacturer());
            if (!StringProcessingUtils.isBlankOrNull(assistiveDevice.getManufactureDate())) entity.setForm2MadeDt(assistiveDevice.getManufactureDate());
            if (!StringProcessingUtils.isBlankOrNull(assistiveDevice.getProductSerialNo())) entity.setForm2Serial(assistiveDevice.getProductSerialNo());
            if (!StringProcessingUtils.isBlankOrNull(assistiveDevice.getStandardCode())) entity.setForm2Code(assistiveDevice.getStandardCode());
        }

        if (claimant != null) {
            if (claimant.getFamily() != null) {
                if (!StringProcessingUtils.isBlankOrNull(claimant.getFamily().getName())) entity.setForm3Name(claimant.getFamily().getName());
                if (!StringProcessingUtils.isBlankOrNull(claimant.getFamily().getJumin())) entity.setForm3Jumin(claimant.getFamily().getJumin());
                if (!StringProcessingUtils.isBlankOrNull(claimant.getFamily().getRelation())) entity.setForm3Relation(claimant.getFamily().getRelation());
                if (!StringProcessingUtils.isBlankOrNull(claimant.getFamily().getHomePhoneNumber())) entity.setForm3Tel(claimant.getFamily().getHomePhoneNumber());
                if (!StringProcessingUtils.isBlankOrNull(claimant.getFamily().getMobilePhoneNumber())) entity.setForm3Phone(claimant.getFamily().getMobilePhoneNumber());
            }
            if (claimant.getSeller() != null) {
                if (!StringProcessingUtils.isBlankOrNull(claimant.getSeller().getCompanyName())) entity.setForm3CompanyName(claimant.getSeller().getCompanyName());
                if (!StringProcessingUtils.isBlankOrNull(claimant.getSeller().getBusinessNo())) entity.setForm3CompanyNumber(claimant.getSeller().getBusinessNo());
                if (!StringProcessingUtils.isBlankOrNull(claimant.getSeller().getRepresentative())) entity.setForm3Representative(claimant.getSeller().getRepresentative());
                if (!StringProcessingUtils.isBlankOrNull(claimant.getSeller().getPhoneNumber())) entity.setForm3CompanyTel(claimant.getSeller().getPhoneNumber());
                if (!StringProcessingUtils.isBlankOrNull(claimant.getSeller().getMobilePhoneNumber())) entity.setForm3CompanyPhone(claimant.getSeller().getMobilePhoneNumber());
            }
        }

        if (purchaseInfo != null) {
            if (!StringProcessingUtils.isBlankOrNull(purchaseInfo.getCompanyName())) entity.setForm4Name(purchaseInfo.getCompanyName());
            if (!StringProcessingUtils.isBlankOrNull(purchaseInfo.getRepresentative())) entity.setForm4Representative(purchaseInfo.getRepresentative());
            if (!StringProcessingUtils.isBlankOrNull(purchaseInfo.getBusinessNo())) entity.setForm4Number(purchaseInfo.getBusinessNo());
            if (!StringProcessingUtils.isBlankOrNull(purchaseInfo.getPhoneNumber())) entity.setForm4Tel(purchaseInfo.getPhoneNumber());
            if (!StringProcessingUtils.isBlankOrNull(purchaseInfo.getAddress())) entity.setForm4Address(purchaseInfo.getAddress());
        }

        // 기준액 매핑
        if (!StringProcessingUtils.isBlankOrNull(standardAmount1)) entity.setForm5Standard1(standardAmount1);
        if (!StringProcessingUtils.isBlankOrNull(standardAmount2)) entity.setForm5Standard2(standardAmount2);
        if (!StringProcessingUtils.isBlankOrNull(standardAmount3)) entity.setForm5Standard3(standardAmount3);
        if (!StringProcessingUtils.isBlankOrNull(standardAmount4)) entity.setForm5Standard4(standardAmount4);
        
        // 고시금액 매핑
        if (!StringProcessingUtils.isBlankOrNull(notifiedAmount1)) entity.setForm6Notice1(notifiedAmount1);
        if (!StringProcessingUtils.isBlankOrNull(notifiedAmount2)) entity.setForm6Notice2(notifiedAmount2);
        if (!StringProcessingUtils.isBlankOrNull(notifiedAmount3)) entity.setForm6Notice3(notifiedAmount3);
        if (!StringProcessingUtils.isBlankOrNull(notifiedAmount4)) entity.setForm6Notice4(notifiedAmount4);
        
        // 실구입금액 매핑
        if (!StringProcessingUtils.isBlankOrNull(actualPurchaseAmount1)) entity.setForm7Amount1(actualPurchaseAmount1);
        if (!StringProcessingUtils.isBlankOrNull(actualPurchaseAmount2)) entity.setForm7Amount2(actualPurchaseAmount2);
        if (!StringProcessingUtils.isBlankOrNull(actualPurchaseAmount3)) entity.setForm7Amount3(actualPurchaseAmount3);
        if (!StringProcessingUtils.isBlankOrNull(actualPurchaseAmount4)) entity.setForm7Amount4(actualPurchaseAmount4);
        
        // 본인부담액 매핑
        if (!StringProcessingUtils.isBlankOrNull(selfPaymentAmount1)) entity.setForm8Amount1(selfPaymentAmount1);
        if (!StringProcessingUtils.isBlankOrNull(selfPaymentAmount2)) entity.setForm8Amount2(selfPaymentAmount2);
        if (!StringProcessingUtils.isBlankOrNull(selfPaymentAmount3)) entity.setForm8Amount3(selfPaymentAmount3);
        if (!StringProcessingUtils.isBlankOrNull(selfPaymentAmount4)) entity.setForm8Amount4(selfPaymentAmount4);
        
        // 청구금액 매핑 (자동 계산: 실구입금액 - 본인부담액, 직접 입력값이 있으면 그 값 사용)
        if (!StringProcessingUtils.isBlankOrNull(claimAmount1)) {
            entity.setForm9Amount1(claimAmount1);
        } else {
            calculateAndSetClaimAmount(actualPurchaseAmount1, selfPaymentAmount1, entity::setForm9Amount1);
        }
        
        if (!StringProcessingUtils.isBlankOrNull(claimAmount2)) {
            entity.setForm9Amount2(claimAmount2);
        } else {
            calculateAndSetClaimAmount(actualPurchaseAmount2, selfPaymentAmount2, entity::setForm9Amount2);
        }
        
        if (!StringProcessingUtils.isBlankOrNull(claimAmount3)) {
            entity.setForm9Amount3(claimAmount3);
        } else {
            calculateAndSetClaimAmount(actualPurchaseAmount3, selfPaymentAmount3, entity::setForm9Amount3);
        }
        
        if (!StringProcessingUtils.isBlankOrNull(claimAmount4)) {
            entity.setForm9Amount4(claimAmount4);
        } else {
            calculateAndSetClaimAmount(actualPurchaseAmount4, selfPaymentAmount4, entity::setForm9Amount4);
        }

        if (bankAccount != null) {
            if (!StringProcessingUtils.isBlankOrNull(bankAccount.getBankName())) entity.setForm10Bank(bankAccount.getBankName());
            if (!StringProcessingUtils.isBlankOrNull(bankAccount.getAccountNo())) entity.setForm10Account(bankAccount.getAccountNo());
            if (!StringProcessingUtils.isBlankOrNull(bankAccount.getAccountHolder())) entity.setForm10Owner(bankAccount.getAccountHolder());
            if (!StringProcessingUtils.isBlankOrNull(bankAccount.getJuminOrBusinessNo())) entity.setForm10Number(bankAccount.getJuminOrBusinessNo());
            if (!StringProcessingUtils.isBlankOrNull(bankAccount.getAccountType().name())) entity.setForm10AccountType(bankAccount.getAccountType());

        }

        if (!StringProcessingUtils.isBlankOrNull(contractYear)) entity.setWrittenYear(contractYear);
        if (!StringProcessingUtils.isBlankOrNull(contractMonth)) entity.setWrittenMonth(contractMonth);
        if (!StringProcessingUtils.isBlankOrNull(contractDay)) entity.setWrittenDay(contractDay);

        entity.setForm11Name(this.form11Name);
        entity.setForm11Jumin(this.form11Jumin);
        entity.setForm11Relation(this.form11Relation);
        entity.setForm11Phone(form11Phone);
        LocalDate currentDate = LocalDate.now();
        String year = contractYear != null ? contractYear : String.valueOf(currentDate.getYear());
        String month = contractMonth != null ? contractMonth : String.format("%02d", currentDate.getMonthValue());
        String day = contractDay != null ? contractDay : String.format("%02d", currentDate.getDayOfMonth());

        String form11Date = year + "-" + month + "-" + day;
        entity.setForm11Date(form11Date);
    }
    
    // 헬퍼 메소드 추가
    private void calculateAndSetClaimAmount(String actualAmount, String selfAmount, java.util.function.Consumer<String> setter) {
        if (!StringProcessingUtils.isBlankOrNull(actualAmount) && !StringProcessingUtils.isBlankOrNull(selfAmount)) {
            try {
                BigDecimal actual = new BigDecimal(actualAmount);
                BigDecimal self = new BigDecimal(selfAmount);
                BigDecimal claim = actual.subtract(self);
                setter.accept(claim.toString());
            } catch (NumberFormatException e) {
                // 숫자로 파싱 불가능한 경우 계산하지 않음
            }
        }
    }
}
