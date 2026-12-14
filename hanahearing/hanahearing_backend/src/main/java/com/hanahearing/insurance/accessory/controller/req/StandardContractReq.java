package com.hanahearing.insurance.accessory.controller.req;

import com.hanahearing.common.utils.StringProcessingUtils;
import com.hanahearing.domain.InsuranceStandardContract;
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
public class StandardContractReq {

    @Schema(description = "오른쪽 기기 정보")
    private Info right;

    @Schema(description = "왼쪽 기기 정보")
    private Info left;

    @Schema(description = "구매금액 - 계")
    private String total;

    @Schema(description = "계약일: YYYY-MM-DD~~")
    private String contractDt;

    @Schema(description = "갑(수급자) 정보")
    private Recipient recipient;

    @Schema(description = "을(판매자) 정보")
    private Seller seller;

    @Schema(description = "병(수급자의 대리인) 정보")
    private Deputy deputy;

    @Data
    @Schema(description = "양쪽 기기 정보")
    public static class Info {

        @Schema(description = "모델명")
        private String model;

        @Schema(description = "구매금액 - 단가")
        private String price;


        @Schema(description = "제조사")
        private String manufacturer;

        @Schema(description = "형태")
        private String type;
    }

    @Data
    @Schema(description = "갑 (수급자)")
    public static class Recipient {

        @Schema(description = "갑 - 성명")
        private String name;

        @Schema(description = "갑 - 생년월일: YYYY-MM-DD")
        @Pattern(regexp = "^\\d{4}-\\d{2}-\\d{2}$", message = "생년월일은 YYYY-MM-DD 형태여야 합니다.")
        private String birthDate;

        @Schema(description = "갑 - 주소")
        private String address;

        @Schema(description = "갑 - 연락처 ( - 포함)")
        @Pattern(regexp = "^\\d{2,3}-\\d{3,4}-\\d{4}$", message = "전화번호는 하이픈(-)을 포함해야 합니다.")
        private String phoneNumber;
    }

    @Data
    @Schema(description = "을 (판매자)")
    static class Seller {

        @Schema(description = "을 - 등록업소명")
        private String companyName;

        @Schema(description = "을 - 사업자등록번호")
        private String companyNumber;

        @Schema(description = "을 - 사업주성명")
        private String representativeName;

        @Schema(description = "을 - 연락처 ( - 포함)")
        @Pattern(regexp = "^\\d{2,3}-\\d{3,4}-\\d{4}$", message = "전화번호는 하이픈(-)을 포함해야 합니다.")
        private String telephoneNumber;

        @Schema(description = "을 - 주소")
        private String address;
    }

    @Data
    @Schema(description = "병 (수급자의 대리인)")
    public static class Deputy {

        @Schema(description = "병 - 성명")
        private String name;

        @Schema(description = "병 - 관계")
        private String relation;

        @Schema(description = "병 - 생년월일: YYYY-MM-DD")
        @Pattern(regexp = "^\\d{4}-\\d{2}-\\d{2}$", message = "생년월일은 YYYY-MM-DD 형태여야 합니다.")
        private String birthDate;

        @Schema(description = "병 - 연락처 ( - 포함)")
        @Pattern(regexp = "^\\d{2,3}-\\d{3,4}-\\d{4}$", message = "전화번호는 하이픈(-)을 포함해야 합니다.")
        private String phoneNumber;

        @Schema(description = "병 - 주소")
        private String address;
    }

    public void mapRequestToEntity(InsuranceStandardContract entity) {
        if (left != null) {
            if (!StringProcessingUtils.isBlankOrNull(left.getModel())) entity.setLeftModel(left.getModel());
            if (!StringProcessingUtils.isBlankOrNull(left.getPrice())) entity.setLeftPrice(left.getPrice());
            if (!StringProcessingUtils.isBlankOrNull(left.getManufacturer())) entity.setLeftManufacturer(left.getManufacturer());
            if (!StringProcessingUtils.isBlankOrNull(left.getType())) entity.setLeftType(left.getType());
        }

        if (right != null) {
            if (!StringProcessingUtils.isBlankOrNull(right.getModel())) entity.setRightModel(right.getModel());
            if (!StringProcessingUtils.isBlankOrNull(right.getPrice())) entity.setRightPrice(right.getPrice());
            if (!StringProcessingUtils.isBlankOrNull(right.getManufacturer())) entity.setRightManufacturer(right.getManufacturer());
            if (!StringProcessingUtils.isBlankOrNull(right.getType())) entity.setRightType(right.getType());
        }

        if (!StringProcessingUtils.isBlankOrNull(total)) entity.setTotal(total);

        if (!StringProcessingUtils.isBlankOrNull(contractDt)) entity.setContractDt(contractDt);

        if (recipient != null) {
            if (!StringProcessingUtils.isBlankOrNull(recipient.getName())) entity.setForm1Name(recipient.getName());
            if (!StringProcessingUtils.isBlankOrNull(recipient.getBirthDate())) entity.setForm1BirthDate(recipient.getBirthDate());
            if (!StringProcessingUtils.isBlankOrNull(recipient.getPhoneNumber())) entity.setForm1PhoneNumber(recipient.getPhoneNumber());
            if (!StringProcessingUtils.isBlankOrNull(recipient.getAddress())) entity.setForm1Address(recipient.getAddress());
        }

        if (seller != null) {
            if (!StringProcessingUtils.isBlankOrNull(seller.getCompanyName())) entity.setForm2Name(seller.getCompanyName());
            if (!StringProcessingUtils.isBlankOrNull(seller.getCompanyNumber())) entity.setForm2BusinessNumber(seller.getCompanyNumber());
            if (!StringProcessingUtils.isBlankOrNull(seller.getRepresentativeName())) entity.setForm2OwnerName(seller.getRepresentativeName());
            if (!StringProcessingUtils.isBlankOrNull(seller.getTelephoneNumber())) entity.setForm2PhoneNumber(seller.getTelephoneNumber());
            if (!StringProcessingUtils.isBlankOrNull(seller.getAddress())) entity.setForm2Address(seller.getAddress());
        }

        if (deputy != null) {
            if (!StringProcessingUtils.isBlankOrNull(deputy.getName())) entity.setForm3Name(deputy.getName());
            if (!StringProcessingUtils.isBlankOrNull(deputy.getRelation())) entity.setForm3Relationship(deputy.getRelation());
            if (!StringProcessingUtils.isBlankOrNull(deputy.getBirthDate())) entity.setForm3BirthDate(deputy.getBirthDate());
            if (!StringProcessingUtils.isBlankOrNull(deputy.getPhoneNumber())) entity.setForm3PhoneNumber(deputy.getPhoneNumber());
            if (!StringProcessingUtils.isBlankOrNull(deputy.getAddress())) entity.setForm3Address(deputy.getAddress());
        }
    }
}
