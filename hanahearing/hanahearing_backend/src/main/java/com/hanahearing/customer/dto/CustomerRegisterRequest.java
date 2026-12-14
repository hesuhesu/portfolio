package com.hanahearing.customer.dto;

import com.hanahearing.domain.Customer;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.Date;
import java.util.List;
import lombok.Data;

@Data
@Schema(description = "고객 등록 DTO")
public class CustomerRegisterRequest {


	@Schema(description = "고객 id ")
	private Long customerId;

	@Schema(description = "활성화 여부")
	private Boolean isActive;

	@Schema(description = "고객 이름")
	private String name;

	@Schema(description = "고객 별칭")
	private String alias;

	@Schema(description = "고객 코드")
	private String code;

	@Schema(description = "고객 분류", example = "1 -구매 , 2 - 미구매, 3 - 체험 착용")
	private String customerType = "2";

	@Schema(description = "생년월일")
	private Date birth;

	@Schema(description = "성별", example = "1.남자, 2.여자")
	private String gender;

	@Schema(description = "장애정도", example = "0 - 없음, 1 - 경증, 2 - 중증")
	private String disability;

	@Schema(description = "수급자 여부")
	private Boolean isBeneficiary;

	@Schema(description = "이메일")
	private String email;

	@Schema(description = "참고 사항")
	private String remarks;

	@Schema(description = "가입 경로 / 방문유입,온라인,전화유입,기타 ")
	private String referralSource;

	@Schema(description = "가입 경로 기타 내용")
	private String referralSourceDetail;

	@Schema(description = "담당 매장 ID")
	private Integer franchiseId;

	@Schema(description = "담당자 ID")
	private Integer chargeUserId;

	@Schema(description = "true : 강제 등록 (중복 고객 검사로 나온 고객을 무시하고 새로 등록)")
	private Boolean forceInsert = true;


	@Schema(description = "보유 중인 보청기")
	private List<HearingAid> customerHearingAidList;

	@Schema(description = "고객 연락처")
	private List<PhoneNumber> customerPhoneNumberList;

	@Schema(description = "고객 주소")
	private List<Address> customerAddressList;


	@Schema(description = "기타 정보")
	private List<ExtraInfo> customerExtraInfoList;


	@Data
	@Schema(description = "고객 연락처 정보")
	public static class PhoneNumber {

		private Long customerPhoneNumberId;

		@Schema(description = "연락처 유형",
				example = "1. mobile - 핸드폰  \n"
						+ "2. home - 집  \n"
						+ "3. office - 회사  \n"
						+ "4. husband - 남편  \n"
						+ "5. wife - 부인  \n"
						+ "6. daughter - 따님  \n"
						+ "7. son - 아드님  \n"
						+ "8. dil - 며느님  \n"
						+ "9. sil - 사위  \n"
						+ "10. dad - 아버지  \n"
						+ "11. mom - 어머니")
		private String phoneType;

		@Schema(description = "전화번호")
		private String number;

		@Schema(description = "대표 연락처 여부")
		private Boolean defaultFlag;
	}

	@Data
	@Schema(description = "고객 주소 정보")
	public static class Address {

		private Long customerAddressId;

		@Schema(description = "주소 유형", example = "집, 사무실, 보호자")
		private String addressType;

		@Schema(description = "주소")
		private String address;

		@Schema(description = "우편번호")
		private String zipcode;

		@Schema(description = "대표 주소 여부")
		private Boolean defaultFlag;

		@Schema(description = "우편 수신 가능 여부")
		private Boolean mailReceivableFlag;
	}

	@Data
	@Schema(description = "보유 보청기 정보")
	public static class HearingAid {

		private Long customerHearingAidId;

		@Schema(description = "제품 ID")
		private Long productId;

		@Schema(description = "시리얼 번호")
		private String serialNumber;

		@Schema(description = "착용 방향", example = "Lt/Rt")
		private String side;

		@Schema(description = "비고")
		private String remarks;

		@Schema(description = "사용 중 여부")
		private Boolean useFlag;

		@Schema(description = "보조금 가능 여부")
		private Boolean canSubsidy;

		@Schema(description = "판매 ID")
		private Long saleDetailId;

		@Schema(description = "체험 ID")
		private Long experienceId;

		private Long customerId;
	}

	@Data
	@Schema(description = "기타 정보")
	public static class ExtraInfo {

		@Schema(description = "기타사항 ID")
		private Long customerExtraInfoId;


		@Schema(description = "기타사항 내용")
		private String infoValue;
	}

	@Schema(hidden = true)
	private Integer sourceRowNo;

	@Schema(hidden = true)
	private boolean duplicateCheck = true;

	@Schema(hidden = true)
	private boolean fromCustomerExcelUploadFlag = false;

	public static CustomerRegisterRequest from(Customer customer) {
		if (customer == null) {
			return null;
		}
		CustomerRegisterRequest req = new CustomerRegisterRequest();
		req.setCustomerId(customer.getCustomerId());
		req.setIsActive(customer.getIsActive());
		req.setName(customer.getName());
		req.setCode(customer.getCode());
		req.setCustomerType(customer.getType());
		req.setBirth(customer.getBirth());
		req.setGender(customer.getGender());
		req.setDisability(customer.getDisability());
		req.setIsBeneficiary(customer.getIsBeneficiary());
		req.setEmail(customer.getEmail());
		req.setRemarks(customer.getRemarks());
		req.setReferralSource(customer.getReferralSource());
		req.setReferralSourceDetail(customer.getReferralSourceDetail());
		req.setFranchiseId(customer.getFranchiseId());
		req.setChargeUserId(customer.getChargeUserId());
		req.setAlias(customer.getAlias());

		return req;
	}

}


