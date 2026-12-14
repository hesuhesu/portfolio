package com.hanahearing.domain;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.hanahearing.franchiseprintauthority.dto.model.FranchisePrintAuthorityEnum;
import com.hanahearing.franchiseprintauthority.dto.model.FranchisePrintAuthorityItemData;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Schema(description = "가맹점 정보 VO")
public class Franchise {

	@Schema(description = "가맹점 ID")
	private int franchiseId;

	@Schema(description = "센터명")
	private String centerName;

	@Schema(description = "서류 상호명")
	private String documentCenterName;

	@Schema(description = "가맹점 구분 / G.기존지점, S.신규지점, SP1.특수지점1, SP2.특수지점2")
	private String franchiseCode;

	@Schema(description = "대표자")
	private String name;

	@Schema(description = "휴대전화")
	private String phone;

	@Schema(description = "비고")
	private String remark;

	@Schema(description = "이메일")
	private String email;

	@Schema(description = "가맹점 번호")
	private String franchiseTel;

	@Schema(description = "가맹계약서 작성상태 / 1.작성중, 2.아직불가, 3.작성완료")
	private String contractStatus;

	@Schema(description = "사업자 등록번호")
	private String registrationNumber;

	@Schema(description = "가맹점 갱신일자")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate birthDate;

	@Schema(description = "우편번호")
	private String zipcode;

	@Schema(description = "주소1")
	private String address1;

	@Schema(description = "주소2")
	private String address2;

	@Schema(description = "가맹계약서 열람일")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate contractOpenDate;

	@Schema(description = "가맹계약서 작성 가능일자")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate contractWritableDate;

	@Schema(description = "정보공개서 열람일")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate infoOpenDate;

	@Schema(description = "인근 가맹점 현황문서 열람일")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate currentStatusOpenDate;

	@Schema(description = "광고비")
	private int adFee;

	@Schema(description = "광고비 등록일자")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate adFeeRegDate;

	@Schema(description = "로열티")
	private int royaltyFee;

	@Schema(description = "로열티 등록일자")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate royaltyFeeRegDate;

	@Schema(description = "ERP관리비")
	private int erpFee;

	@Schema(description = "ERP관리비 등록일자")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate erpFeeRegDate;

	@Schema(description = "기타 비용")
	private int etcFee;

	@Schema(description = "기타 등록일자")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate etcFeeRegDate;

	@Schema(description = "CMS 등록일자")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate cmsRegisteredDate;

	@Schema(description = "자격증1")
	private String certificate1;

	@Schema(description = "자격증2")
	private String certificate2;

	@Schema(description = "수료증1")
	private String license1;

	@Schema(description = "수료증2")
	private String license2;

	@Schema(description = "수리장비 대금수령 / Y 완료, N 미완료")
	private String repairPayment;

	@Schema(description = "수리장비 납품완료 / Y 완료, N 미완료")
	private String repairDelivery;

	@Schema(description = "수리장비 교육완료 / Y 완료, N 미완료")
	private String repairTraining;

	@Schema(description = "방음부스 대금수령 / Y 완료, N 미완료")
	private String boothPayment;

	@Schema(description = "방음부스 납품완료 / Y 완료, N 미완료")
	private String boothDelivery;


	@Schema(description = "삭제 여부")
	private boolean isDeleted;

	@Schema(description = "계약이행보증금")
	private Integer contractDeposit;

	@Schema(description = "방음부스 비용")
	private Integer soundproofBoothFee;

	@Schema(description = "360음향스피커 비용")
	private Integer speaker360Fee;

	@Schema(description = "3D스캐너 비용")
	private Integer scanner3dFee;

	@Schema(description = "3D도면 비용")
	private Integer drawing3dFee;

	@Schema(description = "청력검사기 비용")
	private Integer hearingTesterFee;

	@Schema(description = "하이프로&아링크 비용")
	private Integer hiproAirlinkFee;

	@Schema(description = "광고비 마감일")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate adFeeEndDate;

	@Schema(description = "로열티 마감일")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate royaltyFeeEndDate;

	@Schema(description = "ERP관리비 마감일")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate erpFeeEndDate;

	@Schema(description = "기타 비용 마감일")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate etcFeeEndDate;

	@Schema(description = "가맹 계약서 작성일")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate contractDate;

	@Schema(description = "가맹점 가상 계좌")
	private String franchiseBank;

	@Schema(description = "가맹점 가상계좌 은행코드")
	private String bankCode;

	@Schema(description = "가맹점 환불계좌")
	private String refundBank;

	@Schema(description = "가맹점 환불계좌 은행코드")
	private String refundBankCode;

	@Schema(description = "보청기 로열티 적용 여부")
	private Boolean hearingAidRoyaltyAccept;

	@Schema(description = "보청기 로열티 금액")
	private Integer hearingAidRoyalty;

	@Schema(description = "가맹점 CAT ID")
	private String catId;

	@Schema(description = "가맹구분(브랜드): HANA=하나히어링, CARE=케어히어링")
	private String franchiseBrand;

	@ArraySchema(
			schema = @Schema(
					description = "가맹점 인쇄 권한 목록",
					implementation = FranchisePrintAuthorityEnum.class
			)
	)
	private List<FranchisePrintAuthorityItemData> authorityList;
}
