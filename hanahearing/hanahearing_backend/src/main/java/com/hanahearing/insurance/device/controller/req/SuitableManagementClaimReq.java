package com.hanahearing.insurance.device.controller.req;

import com.hanahearing.common.utils.StringProcessingUtils;
import com.hanahearing.domain.InsuranceSuitableManagementClaim;
import com.hanahearing.domain.InsuranceSuitableManagementClaimBase;
import com.hanahearing.domain.InsuranceSuitableManagementClaimThird;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class SuitableManagementClaimReq {

    @Schema(description = " 적합관리청구서차수 (null: 1차, 2: 2차, 3: 3차, 4: 4차")
    private Integer degree;

    @Schema(description = "위임/본인청구 구분 (D: 위임, M: 본인청구)")
    private String delegate;

    @Schema(description = "급여를 받은 사람 정보")
    private Recipient recipient;

    @Schema(description = "보청기 정보")
    private HearingAidDevice hearingAidDevice;

    @Schema(description = "적합관리 제공업소")
    private ManagementProvider managementProvider;

    @Schema(description = "적합관리 차수")
    private String managementOrder;

    @Schema(description = "적합관리 업소 변경")
    private ManagementChange managementChange;

    @Schema(description = "적합관리 일자")
    private ManagementDates managementDates;

    @Schema(description = "적합관리 서비스 내용")
    private ManagementServices managementServices;

    @Schema(description = "서비스 금액")
    private String servicePrice;

    @Schema(description = "본인부담액")
    private String selfPaymentAmount;

    @Schema(description = "청구금액")
    private String claimAmount;

    @Schema(description = "수령계좌 정보")
    private BankAccount bankAccount;

    @Schema(description = "청구인 정보")
    private Claimant claimant;

    @Schema(description = "작성 연도")
    private String documentYear;

    @Schema(description = "작성 월")
    private String documentMonth;

    @Schema(description = "작성 일")
    private String documentDay;

    @Schema(description = "서명자명")
    private String signerName;

    @Data
    @Schema(description = "급여를 받은 사람")
    public static class Recipient {
        @Schema(description = "성명")
        private String name;

        @Schema(description = "주민등록번호")
        private String jumin;

        @Schema(description = "전화번호")
        @Pattern(regexp = "^\\d{2,3}-\\d{3,4}-\\d{4}$", message = "전화번호는 하이픈(-)을 포함해야 합니다.")
        private String phoneNumber;
    }

    @Data
    @Schema(description = "보청기 정보")
    public static class HearingAidDevice {
        @Schema(description = "모델명")
        private String model;

        @Schema(description = "제조번호")
        private String serialNumber;

        @Schema(description = "R/L 구분")
        private String side;

        @Schema(description = "제조회사")
        private String manufacturer;

        @Schema(description = "회사 사업자번호")
        private String businessNumber;

        @Schema(description = "구입일자")
        private String purchaseDate;
    }

    @Data
    @Schema(description = "적합관리 제공업소")
    public static class ManagementProvider {
        @Schema(description = "업소명")
        private String name;

        @Schema(description = "사업자번호")
        private String businessNumber;

        @Schema(description = "대표자명")
        private String representative;

        @Schema(description = "주소")
        private String address;

        @Schema(description = "전화번호")
        @Pattern(regexp = "^\\d{2,3}-\\d{3,4}-\\d{4}$", message = "전화번호는 하이픈(-)을 포함해야 합니다.")
        private String phoneNumber;
    }

    @Data
    @Schema(description = "적합관리 업소 변경")
    public static class ManagementChange {
        @Schema(description = "변경 여부")
        private String change;

        @Schema(description = "옵션")
        private String option;
    }

    @Data
    @Schema(description = "적합관리 일자")
    public static class ManagementDates {
        @Schema(description = "1차 관리일자")
        private String date1;

        @Schema(description = "2차 관리일자")
        private String date2;

        @Schema(description = "3차 관리일자")
        private String date3;

        @Schema(description = "4차 관리일자")
        private String date4;
    }

    @Data
    @Schema(description = "적합관리 서비스 내용")
    public static class ManagementServices {
        @Schema(description = "1번 서비스 내용")
        private String serviceText1;

        @Schema(description = "2번 서비스 내용")
        private String serviceText2;

        @Schema(description = "3번 서비스 내용")
        private String serviceText3;

        @Schema(description = "4번 서비스 내용")
        private String serviceText4;

        @Schema(description = "1번 서비스 O/X")
        private String serviceOX1;

        @Schema(description = "2번 서비스 O/X")
        private String serviceOX2;

        @Schema(description = "3번 서비스 O/X")
        private String serviceOX3;

        @Schema(description = "4번 서비스 O/X")
        private String serviceOX4;

        @Schema(description = "1번 서비스 담당자")
        private String serviceName1;

        @Schema(description = "2번 서비스 담당자")
        private String serviceName2;

        @Schema(description = "3번 서비스 담당자")
        private String serviceName3;

        @Schema(description = "4번 서비스 담당자")
        private String serviceName4;

        @Schema(description = "총 담당자")
        private String totalServiceName;
    }

    @Data
    @Schema(description = "수령계좌")
    public static class BankAccount {
        @Schema(description = "계좌 옵션")
        private String accountOption;

        @Schema(description = "은행명")
        private String bankName;

        @Schema(description = "계좌번호")
        private String accountNumber;

        @Schema(description = "예금주명")
        private String accountHolderName;

        @Schema(description = "예금주 주민번호/사업자번호")
        private String holderJuminOrBusinessNumber;
    }

    @Data
    @Schema(description = "청구인")
    public static class Claimant {
        @Schema(description = "청구인명")
        private String name;

        @Schema(description = "주민번호")
        private String jumin;

        @Schema(description = "관계")
        private String relation;

        @Schema(description = "전화번호")
        @Pattern(regexp = "^\\d{2,3}-\\d{3,4}-\\d{4}$", message = "전화번호는 하이픈(-)을 포함해야 합니다.")
        private String phoneNumber;

        @Schema(description = "대표자명")
        private String representative;

        @Schema(description = "서명 포함(가맹점주)")
        private Boolean includeSign1;

        @Schema(description = "서명 포함(제공업소대표자)")
        private Boolean includeSign2;
    }

    public void mapRequestToEntity(InsuranceSuitableManagementClaimBase entity) {
        if (!StringProcessingUtils.isBlankOrNull(delegate)) entity.setDelegate(delegate);

        if (recipient != null) {
            if (!StringProcessingUtils.isBlankOrNull(recipient.getName())) entity.setForm1Name(recipient.getName());
            if (!StringProcessingUtils.isBlankOrNull(recipient.getJumin())) entity.setForm1Jumin(recipient.getJumin());
            if (!StringProcessingUtils.isBlankOrNull(recipient.getPhoneNumber())) entity.setForm1Phone(recipient.getPhoneNumber());
        }

        if (hearingAidDevice != null) {
            if (!StringProcessingUtils.isBlankOrNull(hearingAidDevice.getModel())) entity.setForm2Model(hearingAidDevice.getModel());
            if (!StringProcessingUtils.isBlankOrNull(hearingAidDevice.getSerialNumber())) entity.setForm2Jejo(hearingAidDevice.getSerialNumber());
            if (!StringProcessingUtils.isBlankOrNull(hearingAidDevice.getSide())) entity.setForm2RL(hearingAidDevice.getSide());
            if (!StringProcessingUtils.isBlankOrNull(hearingAidDevice.getManufacturer())) entity.setForm2Comp(hearingAidDevice.getManufacturer());
            if (!StringProcessingUtils.isBlankOrNull(hearingAidDevice.getBusinessNumber())) entity.setForm2CorpNo(hearingAidDevice.getBusinessNumber());
            if (!StringProcessingUtils.isBlankOrNull(hearingAidDevice.getPurchaseDate())) entity.setForm2BuyDt(hearingAidDevice.getPurchaseDate());
        }

        if (managementProvider != null) {
            if (!StringProcessingUtils.isBlankOrNull(managementProvider.getName())) entity.setForm3Name(managementProvider.getName());
            if (!StringProcessingUtils.isBlankOrNull(managementProvider.getBusinessNumber())) entity.setForm3CorpNo(managementProvider.getBusinessNumber());
            if (!StringProcessingUtils.isBlankOrNull(managementProvider.getRepresentative())) entity.setForm3Ceo(managementProvider.getRepresentative());
            if (!StringProcessingUtils.isBlankOrNull(managementProvider.getAddress())) entity.setForm3Addr(managementProvider.getAddress());
            if (!StringProcessingUtils.isBlankOrNull(managementProvider.getPhoneNumber())) entity.setForm3Phone(managementProvider.getPhoneNumber());
        }

        if (!StringProcessingUtils.isBlankOrNull(managementOrder)) entity.setForm4Chasu(managementOrder);

        if (managementChange != null) {
            if (!StringProcessingUtils.isBlankOrNull(managementChange.getChange())) entity.setForm5Change(managementChange.getChange());
            if (!StringProcessingUtils.isBlankOrNull(managementChange.getOption())) entity.setForm5Option(managementChange.getOption());
        }

        if (managementDates != null) {
            if (!StringProcessingUtils.isBlankOrNull(managementDates.getDate1())) entity.setForm6Dt1(managementDates.getDate1());
            if (!StringProcessingUtils.isBlankOrNull(managementDates.getDate2())) entity.setForm6Dt2(managementDates.getDate2());
            if (!StringProcessingUtils.isBlankOrNull(managementDates.getDate3())) entity.setForm6Dt3(managementDates.getDate3());
            if (!StringProcessingUtils.isBlankOrNull(managementDates.getDate4())) entity.setForm6Dt4(managementDates.getDate4());
        }

        if (managementServices != null) {
            if (!StringProcessingUtils.isBlankOrNull(managementServices.getServiceText1())) entity.setForm7Text1(managementServices.getServiceText1());
            if (!StringProcessingUtils.isBlankOrNull(managementServices.getServiceText2())) entity.setForm7Text2(managementServices.getServiceText2());
            if (!StringProcessingUtils.isBlankOrNull(managementServices.getServiceText3())) entity.setForm7Text3(managementServices.getServiceText3());
            if (!StringProcessingUtils.isBlankOrNull(managementServices.getServiceText4())) entity.setForm7Text4(managementServices.getServiceText4());
            if (!StringProcessingUtils.isBlankOrNull(managementServices.getServiceOX1())) entity.setForm7OX1(managementServices.getServiceOX1());
            if (!StringProcessingUtils.isBlankOrNull(managementServices.getServiceOX2())) entity.setForm7OX2(managementServices.getServiceOX2());
            if (!StringProcessingUtils.isBlankOrNull(managementServices.getServiceOX3())) entity.setForm7OX3(managementServices.getServiceOX3());
            if (!StringProcessingUtils.isBlankOrNull(managementServices.getServiceOX4())) entity.setForm7OX4(managementServices.getServiceOX4());
            if (!StringProcessingUtils.isBlankOrNull(managementServices.getServiceName1())) entity.setForm7Name1(managementServices.getServiceName1());
            if (!StringProcessingUtils.isBlankOrNull(managementServices.getServiceName2())) entity.setForm7Name2(managementServices.getServiceName2());
            if (!StringProcessingUtils.isBlankOrNull(managementServices.getServiceName3())) entity.setForm7Name3(managementServices.getServiceName3());
            if (!StringProcessingUtils.isBlankOrNull(managementServices.getServiceName4())) entity.setForm7Name4(managementServices.getServiceName4());
            if (!StringProcessingUtils.isBlankOrNull(managementServices.getTotalServiceName())) entity.setForm7Name(managementServices.getTotalServiceName());
        }

        if (!StringProcessingUtils.isBlankOrNull(servicePrice)) entity.setForm8Price(servicePrice);
        if (!StringProcessingUtils.isBlankOrNull(selfPaymentAmount)) entity.setForm9MySpend(selfPaymentAmount);
        if (!StringProcessingUtils.isBlankOrNull(claimAmount)) entity.setForm10Charge(claimAmount);

        if (bankAccount != null) {
            if (!StringProcessingUtils.isBlankOrNull(bankAccount.getAccountOption())) entity.setForm11Option(bankAccount.getAccountOption());
            if (!StringProcessingUtils.isBlankOrNull(bankAccount.getBankName())) entity.setForm11Bank(bankAccount.getBankName());
            if (!StringProcessingUtils.isBlankOrNull(bankAccount.getAccountNumber())) entity.setForm11Account(bankAccount.getAccountNumber());
            if (!StringProcessingUtils.isBlankOrNull(bankAccount.getAccountHolderName())) entity.setForm11AccountName(bankAccount.getAccountHolderName());
            if (!StringProcessingUtils.isBlankOrNull(bankAccount.getHolderJuminOrBusinessNumber())) entity.setForm11JuminCorpNo(bankAccount.getHolderJuminOrBusinessNumber());
        }

        if (claimant != null) {
            if (!StringProcessingUtils.isBlankOrNull(claimant.getName())) entity.setForm12Name(claimant.getName());
            if (!StringProcessingUtils.isBlankOrNull(claimant.getJumin())) entity.setForm12Jumin(claimant.getJumin());
            if (!StringProcessingUtils.isBlankOrNull(claimant.getRelation())) entity.setForm12Relation(claimant.getRelation());
            if (!StringProcessingUtils.isBlankOrNull(claimant.getPhoneNumber())) entity.setForm12Phone(claimant.getPhoneNumber());
            if (!StringProcessingUtils.isBlankOrNull(claimant.getRepresentative())) entity.setForm12Ceo(claimant.getRepresentative());
//            if (!StringProcessingUtils.isBlankOrNull(claimant.getIncludeSign1())) entity.setForm12Ceo(claimant.getRepresentative());
//            if (!StringProcessingUtils.isBlankOrNull(claimant.getIncludeSign2())) entity.setForm12Ceo(claimant.getRepresentative());
        }

        if (!StringProcessingUtils.isBlankOrNull(documentYear)) entity.setDateyyyy(documentYear);
        if (!StringProcessingUtils.isBlankOrNull(documentMonth)) entity.setDatemm(documentMonth);
        if (!StringProcessingUtils.isBlankOrNull(documentDay)) entity.setDatedd(documentDay);
        if (!StringProcessingUtils.isBlankOrNull(signerName)) entity.setSignName(signerName);
    }
}
