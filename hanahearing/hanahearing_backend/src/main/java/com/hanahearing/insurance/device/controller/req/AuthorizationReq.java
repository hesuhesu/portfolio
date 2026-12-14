package com.hanahearing.insurance.device.controller.req;

import com.hanahearing.common.utils.StringProcessingUtils;
import com.hanahearing.domain.InsuranceDeviceAuthorization;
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
public class AuthorizationReq {

    @Schema(description = "위임인 정보")
    private Delegator delegator;

    @Schema(description = "보조기기 판매업자 정보")
    private Seller seller;

    @Schema(description = "위임사항")
    private String remark;

    @Schema(description = "위임 날짜(YYYY-MM-DD)")
    @Pattern(regexp = "^\\d{4}-\\d{2}-\\d{2}$", message = "위임 날짜는 YYYY-MM-DD 형태여야 합니다.")
    private String delegationDate;

    @Schema(description = "작성 날짜(YYYY-MM-DD)")
    @Pattern(regexp = "^\\d{4}-\\d{2}-\\d{2}$", message = "작성 날짜는 YYYY-MM-DD 형태여야 합니다.")
    private String writtenDate;

    @Data
    @Schema(description = "위임인")
    public static class Delegator {

        @Schema(description = "위임인 - 가입자 또는 피부양자 - 성명")
        private String subName;

        @Schema(description = "위임인 - 가입자 또는 피부양자 - 주민(외국인)등록번호")
        private String subJumin;

        @Schema(description = "위임인 - 법정대리인 또는 가족 - 성명")
        private String deputyName;

        @Schema(description = "위임인 - 법정대리인 또는 가족 - 생년월일(YYYY-MM-DD)")
        @Pattern(regexp = "^\\d{4}-\\d{2}-\\d{2}$", message = "생년월일은 YYYY-MM-DD 형태여야 합니다.")
        private String deputyBirthDate;

        @Schema(description = "위임인 - 법정대리인 또는 가족 - 가입자/피부양자와의 관계")
        private String deputyRelation;

        @Schema(description = "위임인 - 전화번호 (- 포함)")
        @Pattern(regexp = "^\\d{2,3}-\\d{3,4}-\\d{4}$", message = "전화번호는 하이픈(-)을 포함해야 합니다.")
        private String phoneNumber;

        @Schema(description = "위임인 - 문자메시지 수신 동의 여부")
        private Boolean isAgreeSMS;
    }

    @Data
    @Schema(description = "보조기기 판매업자")
    public static class Seller {

        @Schema(description = "보조기기 판매업자 - 상호")
        private String name;

        @Schema(description = "보조기기 판매업자 - 사업자등록번호(- 포함)")
        private String businessNumber;

        @Schema(description = "보조기기 판매업자 - 대표자 성명")
        private String representativeName;

        @Schema(description = "보조기기 판매업자 - 전화번호")
        private String phoneNumber;
    }

    public void mapRequestToEntity(InsuranceDeviceAuthorization entity) {

        if (delegator != null) {
            if (!StringProcessingUtils.isBlankOrNull(delegator.getSubName())) {
                entity.setForm1Name(delegator.getSubName());
            }
            if (!StringProcessingUtils.isBlankOrNull(delegator.getSubJumin())) {
                entity.setForm1Jumin(delegator.getSubJumin());
            }
            if (!StringProcessingUtils.isBlankOrNull(delegator.getDeputyName())) {
                entity.setForm1LegalName(delegator.getDeputyName());
            }
            if (!StringProcessingUtils.isBlankOrNull(delegator.getDeputyBirthDate())) {
                entity.setForm1LegalBirthDate(delegator.getDeputyBirthDate());
            }
            if (!StringProcessingUtils.isBlankOrNull(delegator.getDeputyRelation())) {
                entity.setForm1LegalRelation(delegator.getDeputyRelation());
            }
            if (!StringProcessingUtils.isBlankOrNull(delegator.getPhoneNumber())) {
                entity.setForm1PhoneNumber(delegator.getPhoneNumber());
            }
            if (delegator.getIsAgreeSMS() != null) {
                entity.setForm1SmsAgree(delegator.getIsAgreeSMS());
            }
        }

        if (seller != null) {
            if (!StringProcessingUtils.isBlankOrNull(seller.getName())) {
                entity.setForm2Name(seller.getName());
            }
            if (!StringProcessingUtils.isBlankOrNull(seller.getBusinessNumber())) {
                entity.setForm2BusinessNumber(seller.getBusinessNumber());
            }
            if (!StringProcessingUtils.isBlankOrNull(seller.getRepresentativeName())) {
                entity.setForm2OwnerName(seller.getRepresentativeName());
            }
            if (!StringProcessingUtils.isBlankOrNull(seller.getPhoneNumber())) {
                entity.setForm2PhoneNumber(seller.getPhoneNumber());
            }
        }

        if (!StringProcessingUtils.isBlankOrNull(remark)) {
            entity.setForm3Remark(remark);
        }

        if (!StringProcessingUtils.isBlankOrNull(delegationDate)) {
            entity.setContractDt(delegationDate);
        }

        if (!StringProcessingUtils.isBlankOrNull(writtenDate)) {
            entity.setWrittenDate(writtenDate);
        }
    }
}