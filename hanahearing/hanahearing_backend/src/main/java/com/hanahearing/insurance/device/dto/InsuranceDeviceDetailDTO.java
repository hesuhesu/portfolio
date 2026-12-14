package com.hanahearing.insurance.device.dto;

import com.hanahearing.customer.dto.CustomerRes;
import com.hanahearing.domain.BankCode;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.InsuranceDeviceAuthorization;
import com.hanahearing.domain.InsuranceSuitableManagementClaim;
import com.hanahearing.domain.InsuranceSuitableManagementClaimFourth;
import com.hanahearing.domain.InsuranceSuitableManagementClaimSecond;
import com.hanahearing.domain.InsuranceSuitableManagementClaimThird;
import com.hanahearing.domain.UserFile;
import com.hanahearing.product.dto.response.ProductDetailResponse;
import com.hanahearing.sale.dto.response.GetSaleDetailRes;
import io.swagger.v3.oas.annotations.media.Schema;
import java.text.SimpleDateFormat;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class InsuranceDeviceDetailDTO {

	@Schema(description = "보험 보청기 장치 청구 ID")
	private Long insuranceDocumentId;

	@Schema(description = "판매 ID")
	private Long saleId;

	@Schema(description = "고객 ID")
	private Long customerId;
	private String customerName;
	private String customerAlias;

	@Schema(description = "상품 ID")
	private Long productId;
	private String productName;

	@Schema(description = "가맹점 ID")
	private Integer franchiseId;

	// insurance_document 테이블에서 추가로 가져올 필드들
	@Schema(description = "청구 금액")
	private Long price;

	@Schema(description = "본인부담금")
	private Long myCharge;

	@Schema(description = "위임금액")
	private Long delegateAmount;

	@Schema(description = "청구일")
	private String chargeDt;

	@Schema(description = "위임 여부 (D:위임, M:본인)")
	private String delegate;

	@Schema(description = "1차 제출일")
	private LocalDate submitDt1;

	@Schema(description = "2차 제출일")
	private LocalDate submitDt2;

	@Schema(description = "3차 제출일")
	private LocalDate submitDt3;

	@Schema(description = "4차 제출일")
	private LocalDate submitDt4;

	@Schema(description = "1차 입금확인")
	private String submitChecked1;

	@Schema(description = "2차 입금확인")
	private String submitChecked2;

	@Schema(description = "3차 입금확인")
	private String submitChecked3;

	@Schema(description = "4차 입금확인")
	private String submitChecked4;

	@Schema(description = "적합관리급여청구서")
	private InsuranceSuitableManagementClaim suitableManagementClaim;

	@Schema(description = "적합관리급여청구서 2차")
	private InsuranceSuitableManagementClaimSecond suitableManagementClaimSecond;

	@Schema(description = "적합관리급여청구서 3차")
	private InsuranceSuitableManagementClaimThird suitableManagementClaimThird;

	@Schema(description = "적합관리급여청구서 4차")
	private InsuranceSuitableManagementClaimFourth suitableManagementClaimFourth;

	// 파일 정보 필드들
	@Schema(description = "청력검사지")
	private FileInfo hearingTestFile;

	@Schema(description = "피팅리포트")
	private FileInfo fittingReportFile;

	@Schema(description = "자부담영수증")
	private FileInfo paymentReceiptFile;

	@Schema(description = "세금계산서")
	private FileInfo taxInvoiceFile;

	@Schema(description = "적합관리급여청구서 1차 파일")
	private FileInfo suitableManagementClaimFile;

	@Schema(description = "적합관리급여청구서 2차 파일")
	private FileInfo suitableManagementClaimSecondFile;

	@Schema(description = "적합관리급여청구서 3차 파일")
	private FileInfo suitableManagementClaimThirdFile;

	@Schema(description = "적합관리급여청구서 4차 파일")
	private FileInfo suitableManagementClaimFourthFile;

	@Schema(description = "위임장")
	private FileInfo authorizationFile;

	@Schema(description = "신분증")
	private FileInfo identificationFile;

	@Schema(description = "청력검사지(다건)")
	private List<FileInfo> hearingTestFiles;

	@Schema(description = "피팅리포트(다건)")
	private List<FileInfo> fittingReportFiles;

	@Schema(description = "자부담영수증(다건)")
	private List<FileInfo> paymentReceiptFiles;

	@Schema(description = "세금계산서(다건)")
	private List<FileInfo> taxInvoiceFiles;

	@Schema(description = "신분증(다건)")
	private List<FileInfo> identificationFiles;

	@Schema(description = "기타서류(다건)")
	private List<FileInfo> otherDocumentsFiles;

	@Schema(description = "위임장 정보")
	private InsuranceDeviceAuthorization authorization;

	@Schema(description = "생성 일자")
	private LocalDateTime createdAt;

	@Schema(description = "수정 일자")
	private LocalDateTime updatedAt;

	public void setInsuranceSuitableManagementClaim(
			CustomerRes customer,
			ProductDetailResponse product,
			GetSaleDetailRes sale,
			Franchise franchise,
			com.hanahearing.domain.OrdersItem ordersItem,
			BankCode franchiseBankCode,
			String manufacturerBusinessNumber,
			String personalPayment,
			String serviceAmount,
			String claimAmount,
			UserFile userSign) {

		InsuranceSuitableManagementClaim claim = new InsuranceSuitableManagementClaim();
		claim.setInsuranceDocumentId(this.insuranceDocumentId);
		delegate = "D";

		// form1 설정 - 급여를 받은 사람 (Forms 1-3: Customer, Product, Franchise)
		if (customer != null && customer.getCustomerInfo() != null) {
			var customerInfo = customer.getCustomerInfo();
			claim.setForm1Name(customerInfo.getName() != null ? customerInfo.getName() : "");
			// 생년월일을 주민번호 형식(YYMMDD)으로 포맷
			var yyMMdd = new SimpleDateFormat("yyMMdd");
			claim.setForm1Jumin(customerInfo.getBirth() != null ?
					yyMMdd.format(customerInfo.getBirth()) + "-" : "");

			// 목록에서 기본 전화번호 조회
			var defaultPhone = customer.getCustomerPhoneNumberList() != null ?
					customer.getCustomerPhoneNumberList().stream()
							.filter(phone -> phone != null && phone.getDefaultFlag() != null
									&& phone.getDefaultFlag())
							.findFirst()
							.orElse(null) : null;
			claim.setForm1Phone(defaultPhone != null && defaultPhone.getNumber() != null ?
					defaultPhone.getNumber() : "");
		}

		// form2 설정 - 보청기 정보
		if (product != null && sale != null) {
			var productDetail = product.getProductDetailData();
			var saleBasic = sale.getBasicData();

			if (productDetail != null) {
				claim.setForm2Model(
						productDetail.getProductName() != null ? productDetail.getProductName() : "");
				claim.setForm2Comp(
						productDetail.getManufacturerName() != null ? productDetail.getManufacturerName() : "");
				claim.setForm2Jejo(
						productDetail.getSerialNumberList() != null ? productDetail.getSerialNumberList() : "");
				// 제조업체 사업자번호 설정 (확장된 기능)
				claim.setForm2CorpNo(manufacturerBusinessNumber != null ? manufacturerBusinessNumber : "");
			}

			// OrdersItem에서 earSide 정보 설정
			if (ordersItem != null && ordersItem.getEarSide() != null) {
				claim.setForm2RL(ordersItem.getEarSide().substring(0, 1));
			}

			if (saleBasic != null && saleBasic.getSaleDate() != null) {
				claim.setForm2BuyDt(saleBasic.getSaleDate());
			}
		}

		// form3 설정 - 적합관리 제공업소
		if (franchise != null) {
			claim.setForm3Name(
					franchise.getDocumentCenterName() != null ? franchise.getDocumentCenterName() : "");
			claim.setForm3CorpNo(
					franchise.getRegistrationNumber() != null ? franchise.getRegistrationNumber() : "");
			claim.setForm3Ceo(franchise.getName() != null ? franchise.getName() : "");

			// address1과 address2 결합
			String address = "";
			if (franchise.getAddress1() != null) {
				address = franchise.getAddress1();
				if (franchise.getAddress2() != null) {
					address += " " + franchise.getAddress2();
				}
			}
			claim.setForm3Addr(address);
			claim.setForm3Phone(franchise.getPhone() != null ? franchise.getPhone() : "");
		}

		// form4 설정 - 적합관리 차수 (실제 데이터에서 계산)
		claim.setForm4Chasu("1");

		// form5 설정 - 적합관리 업소 변경
		claim.setForm5Change(""); // 기본값: 변경 없음
		claim.setForm5Option(""); // 변경 옵션 기본 빈값

		// form6 설정 - 적합관리 일자 (실제 제출일 데이터 사용)
		DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

		claim.setForm6Dt1(this.submitDt1 != null ? this.submitDt1.format(dateFormatter) : "");
		claim.setForm6Dt2(this.submitDt2 != null ? this.submitDt2.format(dateFormatter) : "");
		claim.setForm6Dt3(this.submitDt3 != null ? this.submitDt3.format(dateFormatter) : "");
		claim.setForm6Dt4(this.submitDt4 != null ? this.submitDt4.format(dateFormatter) : "");

		// form7 설정 - 적합관리 서비스 내용 (기본 서비스 내용)
		claim.setForm7Text1("1. 보청기 사용 및 관리에 관한 상담");
		claim.setForm7Text2("2. 청각평가");
		claim.setForm7Text3("3. 보청기 조절");
		claim.setForm7Text4("4. 청능훈련 (선택)");

		claim.setForm7OX1(""); // 1번 서비스 수행됨
		claim.setForm7OX2(""); // 2번 서비스 수행됨
		claim.setForm7OX3(""); // 3번 서비스 수행됨
		claim.setForm7OX4(""); // 4번 서비스 수행됨

		// 서비스 담당자 정보 (가맹점 대표자명으로 설정)
		String serviceName =
				(franchise != null && franchise.getName() != null) ? franchise.getName() : "";
		claim.setForm7Name1(serviceName);
		claim.setForm7Name2(serviceName);
		claim.setForm7Name3(serviceName);
		claim.setForm7Name4(serviceName);
		claim.setForm7Name(serviceName); // 총 담당자

		// form8-10 설정 - 서비스 금액, 본인부담액, 청구금액 (Forms 8-10: Service amount, personal payment, claim amount)
		claim.setForm8Price("50000");
		claim.setForm9MySpend(personalPayment);
		claim.setForm10Charge(claimAmount);

		// form11 설정 - 수령계좌 정보 (Forms 11-12: Bank account, claimant info)
		if (franchiseBankCode != null) {
			claim.setForm11Option("2"); // 기본: 2
			claim.setForm11Bank(franchiseBankCode.getName() != null ? franchiseBankCode.getName() : "");

			// 가맹점 계좌 정보
			if (franchise != null) {
				claim.setForm11Account(franchise.getRefundBank() != null ? franchise.getRefundBank() : "");
				claim.setForm11AccountName(
						franchise.getDocumentCenterName() != null ? franchise.getDocumentCenterName() : "");
				claim.setForm11JuminCorpNo(
						franchise.getRegistrationNumber() != null ? franchise.getRegistrationNumber() : "");
			}
		}

		// form12 설정 - 청구인 정보 (가맹점 대표자 정보로 설정)
		if (franchise != null) {
			claim.setForm12Name(franchise.getName() != null ? franchise.getName() : "");
			claim.setForm12Jumin(""); // 개인정보보호를 위해 빈값
			claim.setForm12Relation("대표자"); // 관계: 대표자
			claim.setForm12Phone(franchise.getPhone() != null ? franchise.getPhone() : "");
			claim.setForm12Ceo(franchise.getName() != null ? franchise.getName() : "");
		}

		// 문서 작성일 설정 (현재 날짜)
		LocalDate currentDate = LocalDate.now();
		claim.setDateyyyy(String.valueOf(currentDate.getYear()));
		claim.setDatemm(String.format("%02d", currentDate.getMonthValue()));
		claim.setDatedd(String.format("%02d", currentDate.getDayOfMonth()));

		// 서명자명 설정 (가맹점 대표자명)
		if (franchise != null && franchise.getName() != null) {
			claim.setSignName(franchise.getName());
		}

		// sign2, sign3 초기 설정
		// sign2: 청구인 서명 (본인청구 M) 또는 대표자 서명 (위임 D)
		if ("M".equals(this.delegate)) {
			// 본인청구: 청구인 서명 (프론트에서 업로드 필요)
			claim.setSignFileKey2("");
			claim.setSignFileUrl2("");
			claim.setSignFileOrgName2("");
		} else {
			// 위임: 대표자 서명
			if (franchise != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
				claim.setSignFileKey2("ceo_stamp");
				claim.setSignFileUrl2("insurance_device/");
				claim.setSignFileOrgName2("ceo_stamp.png");
			} else if (userSign != null) {
				// 가맹점: 사용자 서명
				claim.setSignFileKey2(userSign.getFileKey());
				claim.setSignFileUrl2(userSign.getFileUrl());
				claim.setSignFileOrgName2(userSign.getFileOrgname());
			} else {
				claim.setSignFileKey2("");
				claim.setSignFileUrl2("");
				claim.setSignFileOrgName2("");
			}
		}

		// delegateSign2: delegate 값과 무관하게 항상 D모드 서명 설정
		if (franchise != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
			claim.setDelegateSignFileKey2("ceo_stamp");
			claim.setDelegateSignFileUrl2("insurance_device/");
		} else if (userSign != null) {
			claim.setDelegateSignFileKey2(userSign.getFileKey());
			claim.setDelegateSignFileUrl2(userSign.getFileUrl());
		} else {
			claim.setDelegateSignFileKey2("");
			claim.setDelegateSignFileUrl2("");
		}

		// sign3: 적합관리 제공업소 대표자 서명 (항상 필요)
		if (franchise != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
			claim.setSignFileKey3("ceo_stamp");
			claim.setSignFileUrl3("insurance_device/");
			claim.setSignFileOrgName3("ceo_stamp.png");
		} else if (userSign != null) {
			// 가맹점: 사용자 서명
			claim.setSignFileKey3(userSign.getFileKey());
			claim.setSignFileUrl3(userSign.getFileUrl());
			claim.setSignFileOrgName3(userSign.getFileOrgname());
		} else {
			claim.setSignFileKey3("");
			claim.setSignFileUrl3("");
			claim.setSignFileOrgName3("");
		}

		this.suitableManagementClaim = claim;
	}

	public void setInsuranceSuitableManagementClaimSecond(
			CustomerRes customer,
			ProductDetailResponse product,
			GetSaleDetailRes sale,
			Franchise franchise,
			com.hanahearing.domain.OrdersItem ordersItem,
			BankCode franchiseBankCode,
			String manufacturerBusinessNumber,
			String personalPayment,
			String serviceAmount,
			String claimAmount,
			UserFile userSign) {

		InsuranceSuitableManagementClaimSecond claim = new InsuranceSuitableManagementClaimSecond();
		claim.setInsuranceDocumentId(this.insuranceDocumentId);

		// form1 설정 - 급여를 받은 사람 (Forms 1-3: Customer, Product, Franchise)
		if (customer != null && customer.getCustomerInfo() != null) {
			var customerInfo = customer.getCustomerInfo();
			claim.setForm1Name(customerInfo.getName() != null ? customerInfo.getName() : "");
			// 생년월일을 주민번호 형식(YYMMDD)으로 포맷
			var yyMMdd = new SimpleDateFormat("yyMMdd");
			claim.setForm1Jumin(customerInfo.getBirth() != null ?
					yyMMdd.format(customerInfo.getBirth()) + "-" : "");

			// 목록에서 기본 전화번호 조회
			var defaultPhone = customer.getCustomerPhoneNumberList() != null ?
					customer.getCustomerPhoneNumberList().stream()
							.filter(phone -> phone != null && phone.getDefaultFlag() != null
									&& phone.getDefaultFlag())
							.findFirst()
							.orElse(null) : null;
			claim.setForm1Phone(defaultPhone != null && defaultPhone.getNumber() != null ?
					defaultPhone.getNumber() : "");
		}

		// form2 설정 - 보청기 정보
		if (product != null && sale != null) {
			var productDetail = product.getProductDetailData();
			var saleBasic = sale.getBasicData();

			if (productDetail != null) {
				claim.setForm2Model(
						productDetail.getProductName() != null ? productDetail.getProductName() : "");
				claim.setForm2Comp(
						productDetail.getManufacturerName() != null ? productDetail.getManufacturerName() : "");
				claim.setForm2Jejo(
						productDetail.getSerialNumberList() != null ? productDetail.getSerialNumberList() : "");
				// 제조업체 사업자번호 설정 (확장된 기능)
				claim.setForm2CorpNo(manufacturerBusinessNumber != null ? manufacturerBusinessNumber : "");
			}

			// OrdersItem에서 earSide 정보 설정
			if (ordersItem != null && ordersItem.getEarSide() != null) {
				claim.setForm2RL(ordersItem.getEarSide().substring(0, 1));
			}

			if (saleBasic != null && saleBasic.getSaleDate() != null) {
				claim.setForm2BuyDt(saleBasic.getSaleDate());
			}
		}

		// form3 설정 - 적합관리 제공업소
		if (franchise != null) {
			claim.setForm3Name(
					franchise.getDocumentCenterName() != null ? franchise.getDocumentCenterName() : "");
			claim.setForm3CorpNo(
					franchise.getRegistrationNumber() != null ? franchise.getRegistrationNumber() : "");
			claim.setForm3Ceo(franchise.getName() != null ? franchise.getName() : "");

			// address1과 address2 결합
			String address = "";
			if (franchise.getAddress1() != null) {
				address = franchise.getAddress1();
				if (franchise.getAddress2() != null) {
					address += " " + franchise.getAddress2();
				}
			}
			claim.setForm3Addr(address);
			claim.setForm3Phone(franchise.getPhone() != null ? franchise.getPhone() : "");
		}

		// form4 설정 - 적합관리 차수 (실제 데이터에서 계산)
		claim.setForm4Chasu("2");

		// form5 설정 - 적합관리 업소 변경
		claim.setForm5Change(""); // 기본값: 변경 없음
		claim.setForm5Option(""); // 변경 옵션 기본 빈값

		// form6 설정 - 적합관리 일자 (실제 제출일 데이터 사용)
		DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

		claim.setForm6Dt1(this.submitDt1 != null ? this.submitDt1.format(dateFormatter) : "");
		claim.setForm6Dt2(this.submitDt2 != null ? this.submitDt2.format(dateFormatter) : "");
		claim.setForm6Dt3(this.submitDt3 != null ? this.submitDt3.format(dateFormatter) : "");
		claim.setForm6Dt4(this.submitDt4 != null ? this.submitDt4.format(dateFormatter) : "");

		// form7 설정 - 적합관리 서비스 내용 (기본 서비스 내용)
		claim.setForm7Text1("1. 보청기 사용 및 관리에 관한 상담");
		claim.setForm7Text2("2. 청각평가");
		claim.setForm7Text3("3. 보청기 조절");
		claim.setForm7Text4("4. 청능훈련 (선택)");

		claim.setForm7OX1(""); // 1번 서비스 수행됨
		claim.setForm7OX2(""); // 2번 서비스 수행됨
		claim.setForm7OX3(""); // 3번 서비스 수행됨
		claim.setForm7OX4(""); // 4번 서비스 수행됨

		// 서비스 담당자 정보 (가맹점 대표자명으로 설정)
		String serviceName =
				(franchise != null && franchise.getName() != null) ? franchise.getName() : "";
		claim.setForm7Name1(serviceName);
		claim.setForm7Name2(serviceName);
		claim.setForm7Name3(serviceName);
		claim.setForm7Name4(serviceName);
		claim.setForm7Name(serviceName); // 총 담당자

		// form8-10 설정 - 서비스 금액, 본인부담액, 청구금액 (Forms 8-10: Service amount, personal payment, claim amount)
		claim.setForm8Price("50000");
		claim.setForm9MySpend(personalPayment);
		claim.setForm10Charge(claimAmount);

		// form11 설정 - 수령계좌 정보 (Forms 11-12: Bank account, claimant info)
		if (franchiseBankCode != null) {
			claim.setForm11Option("2"); // 기본: 2
			claim.setForm11Bank(franchiseBankCode.getName() != null ? franchiseBankCode.getName() : "");

			// 가맹점 계좌 정보
			if (franchise != null) {
				claim.setForm11Account(franchise.getRefundBank() != null ? franchise.getRefundBank() : "");
				claim.setForm11AccountName(
						franchise.getDocumentCenterName() != null ? franchise.getDocumentCenterName() : "");
				claim.setForm11JuminCorpNo(
						franchise.getRegistrationNumber() != null ? franchise.getRegistrationNumber() : "");
			}
		}

		// form12 설정 - 청구인 정보 (가맹점 대표자 정보로 설정)
		if (franchise != null) {
			claim.setForm12Name(franchise.getName() != null ? franchise.getName() : "");
			claim.setForm12Jumin(""); // 개인정보보호를 위해 빈값
			claim.setForm12Relation("대표자"); // 관계: 대표자
			claim.setForm12Phone(franchise.getPhone() != null ? franchise.getPhone() : "");
			claim.setForm12Ceo(franchise.getName() != null ? franchise.getName() : "");
		}

		// 문서 작성일 설정 (현재 날짜)
		LocalDate currentDate = LocalDate.now();
		claim.setDateyyyy(String.valueOf(currentDate.getYear()));
		claim.setDatemm(String.format("%02d", currentDate.getMonthValue()));
		claim.setDatedd(String.format("%02d", currentDate.getDayOfMonth()));

		// 서명자명 설정 (가맹점 대표자명)
		if (franchise != null && franchise.getName() != null) {
			claim.setSignName(franchise.getName());
		}

		// sign2, sign3 초기 설정
		// sign2: 청구인 서명 (본인청구 M) 또는 대표자 서명 (위임 D)
		if ("M".equals(this.delegate)) {
			// 본인청구: 청구인 서명 (프론트에서 업로드 필요)
			claim.setSignFileKey2("");
			claim.setSignFileUrl2("");
			claim.setSignFileOrgName2("");
		} else {
			// 위임: 대표자 서명
			if (franchise != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
				claim.setSignFileKey2("ceo_stamp");
				claim.setSignFileUrl2("insurance_device/");
				claim.setSignFileOrgName2("ceo_stamp.png");
			} else {
				// 가맹점: 사용자 서명 (user 정보 없으니 updateSuitableManagementClaim에서 설정)
				claim.setSignFileKey2("");
				claim.setSignFileUrl2("");
				claim.setSignFileOrgName2("");
			}
		}

		// delegateSign2: delegate 값과 무관하게 항상 D모드 서명 설정
		if (franchise != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
			claim.setDelegateSignFileKey2("ceo_stamp");
			claim.setDelegateSignFileUrl2("insurance_device/");
		} else if (userSign != null) {
			claim.setDelegateSignFileKey2(userSign.getFileKey());
			claim.setDelegateSignFileUrl2(userSign.getFileUrl());
		} else {
			claim.setDelegateSignFileKey2("");
			claim.setDelegateSignFileUrl2("");
		}

		// sign3: 적합관리 제공업소 대표자 서명 (항상 필요)
		if (franchise != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
			claim.setSignFileKey3("ceo_stamp");
			claim.setSignFileUrl3("insurance_device/");
			claim.setSignFileOrgName3("ceo_stamp.png");
		} else {
			// 가맹점: 사용자 서명 (user 정보 없으니 updateSuitableManagementClaim에서 설정)
			claim.setSignFileKey3("");
			claim.setSignFileUrl3("");
			claim.setSignFileOrgName3("");
		}

		this.suitableManagementClaimSecond = claim;
	}

	public void setInsuranceSuitableManagementClaimThird(
			CustomerRes customer,
			ProductDetailResponse product,
			GetSaleDetailRes sale,
			Franchise franchise,
			com.hanahearing.domain.OrdersItem ordersItem,
			BankCode franchiseBankCode,
			String manufacturerBusinessNumber,
			String personalPayment,
			String serviceAmount,
			String claimAmount,
			UserFile userSign) {

		InsuranceSuitableManagementClaimThird claim = new InsuranceSuitableManagementClaimThird();
		claim.setInsuranceDocumentId(this.insuranceDocumentId);

		// form1 설정 - 급여를 받은 사람 (Forms 1-3: Customer, Product, Franchise)
		if (customer != null && customer.getCustomerInfo() != null) {
			var customerInfo = customer.getCustomerInfo();
			claim.setForm1Name(customerInfo.getName() != null ? customerInfo.getName() : "");
			// 생년월일을 주민번호 형식(YYMMDD)으로 포맷
			var yyMMdd = new SimpleDateFormat("yyMMdd");
			claim.setForm1Jumin(customerInfo.getBirth() != null ?
					yyMMdd.format(customerInfo.getBirth()) + "-" : "");

			// 목록에서 기본 전화번호 조회
			var defaultPhone = customer.getCustomerPhoneNumberList() != null ?
					customer.getCustomerPhoneNumberList().stream()
							.filter(phone -> phone != null && phone.getDefaultFlag() != null
									&& phone.getDefaultFlag())
							.findFirst()
							.orElse(null) : null;
			claim.setForm1Phone(defaultPhone != null && defaultPhone.getNumber() != null ?
					defaultPhone.getNumber() : "");
		}

		// form2 설정 - 보청기 정보
		if (product != null && sale != null) {
			var productDetail = product.getProductDetailData();
			var saleBasic = sale.getBasicData();

			if (productDetail != null) {
				claim.setForm2Model(
						productDetail.getProductName() != null ? productDetail.getProductName() : "");
				claim.setForm2Comp(
						productDetail.getManufacturerName() != null ? productDetail.getManufacturerName() : "");
				claim.setForm2Jejo(
						productDetail.getSerialNumberList() != null ? productDetail.getSerialNumberList() : "");
				// 제조업체 사업자번호 설정 (확장된 기능)
				claim.setForm2CorpNo(manufacturerBusinessNumber != null ? manufacturerBusinessNumber : "");
			}

			// OrdersItem에서 earSide 정보 설정
			if (ordersItem != null && ordersItem.getEarSide() != null) {
				claim.setForm2RL(ordersItem.getEarSide().substring(0, 1));
			}

			if (saleBasic != null && saleBasic.getSaleDate() != null) {
				claim.setForm2BuyDt(saleBasic.getSaleDate());
			}
		}

		// form3 설정 - 적합관리 제공업소
		if (franchise != null) {
			claim.setForm3Name(
					franchise.getDocumentCenterName() != null ? franchise.getDocumentCenterName() : "");
			claim.setForm3CorpNo(
					franchise.getRegistrationNumber() != null ? franchise.getRegistrationNumber() : "");
			claim.setForm3Ceo(franchise.getName() != null ? franchise.getName() : "");

			// address1과 address2 결합
			String address = "";
			if (franchise.getAddress1() != null) {
				address = franchise.getAddress1();
				if (franchise.getAddress2() != null) {
					address += " " + franchise.getAddress2();
				}
			}
			claim.setForm3Addr(address);
			claim.setForm3Phone(franchise.getPhone() != null ? franchise.getPhone() : "");
		}

		// form4 설정 - 적합관리 차수 (실제 데이터에서 계산)
		claim.setForm4Chasu("3");

		// form5 설정 - 적합관리 업소 변경
		claim.setForm5Change(""); // 기본값: 변경 없음
		claim.setForm5Option(""); // 변경 옵션 기본 빈값

		// form6 설정 - 적합관리 일자 (실제 제출일 데이터 사용)
		DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

		claim.setForm6Dt1(this.submitDt1 != null ? this.submitDt1.format(dateFormatter) : "");
		claim.setForm6Dt2(this.submitDt2 != null ? this.submitDt2.format(dateFormatter) : "");
		claim.setForm6Dt3(this.submitDt3 != null ? this.submitDt3.format(dateFormatter) : "");
		claim.setForm6Dt4(this.submitDt4 != null ? this.submitDt4.format(dateFormatter) : "");

		// form7 설정 - 적합관리 서비스 내용 (기본 서비스 내용)
		claim.setForm7Text1("1. 보청기 사용 및 관리에 관한 상담");
		claim.setForm7Text2("2. 청각평가");
		claim.setForm7Text3("3. 보청기 조절");
		claim.setForm7Text4("4. 청능훈련 (선택)");

		claim.setForm7OX1(""); // 1번 서비스 수행됨
		claim.setForm7OX2(""); // 2번 서비스 수행됨
		claim.setForm7OX3(""); // 3번 서비스 수행됨
		claim.setForm7OX4(""); // 4번 서비스 수행됨

		// 서비스 담당자 정보 (가맹점 대표자명으로 설정)
		String serviceName =
				(franchise != null && franchise.getName() != null) ? franchise.getName() : "";
		claim.setForm7Name1(serviceName);
		claim.setForm7Name2(serviceName);
		claim.setForm7Name3(serviceName);
		claim.setForm7Name4(serviceName);
		claim.setForm7Name(serviceName); // 총 담당자

		// form8-10 설정 - 서비스 금액, 본인부담액, 청구금액 (Forms 8-10: Service amount, personal payment, claim amount)
		claim.setForm8Price("50000");
		claim.setForm9MySpend(personalPayment);
		claim.setForm10Charge(claimAmount);

		// form11 설정 - 수령계좌 정보 (Forms 11-12: Bank account, claimant info)
		if (franchiseBankCode != null) {
			claim.setForm11Option("2"); // 기본: 2
			claim.setForm11Bank(franchiseBankCode.getName() != null ? franchiseBankCode.getName() : "");

			// 가맹점 계좌 정보
			if (franchise != null) {
				claim.setForm11Account(franchise.getRefundBank() != null ? franchise.getRefundBank() : "");
				claim.setForm11AccountName(
						franchise.getDocumentCenterName() != null ? franchise.getDocumentCenterName() : "");
				claim.setForm11JuminCorpNo(
						franchise.getRegistrationNumber() != null ? franchise.getRegistrationNumber() : "");
			}
		}

		// form12 설정 - 청구인 정보 (가맹점 대표자 정보로 설정)
		if (franchise != null) {
			claim.setForm12Name(franchise.getName() != null ? franchise.getName() : "");
			claim.setForm12Jumin(""); // 개인정보보호를 위해 빈값
			claim.setForm12Relation("대표자"); // 관계: 대표자
			claim.setForm12Phone(franchise.getPhone() != null ? franchise.getPhone() : "");
			claim.setForm12Ceo(franchise.getName() != null ? franchise.getName() : "");
		}

		// 문서 작성일 설정 (현재 날짜)
		LocalDate currentDate = LocalDate.now();
		claim.setDateyyyy(String.valueOf(currentDate.getYear()));
		claim.setDatemm(String.format("%02d", currentDate.getMonthValue()));
		claim.setDatedd(String.format("%02d", currentDate.getDayOfMonth()));

		// 서명자명 설정 (가맹점 대표자명)
		if (franchise != null && franchise.getName() != null) {
			claim.setSignName(franchise.getName());
		}

		// sign2, sign3 초기 설정
		// sign2: 청구인 서명 (본인청구 M) 또는 대표자 서명 (위임 D)
		if ("M".equals(this.delegate)) {
			// 본인청구: 청구인 서명 (프론트에서 업로드 필요)
			claim.setSignFileKey2("");
			claim.setSignFileUrl2("");
			claim.setSignFileOrgName2("");
		} else {
			// 위임: 대표자 서명
			if (franchise != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
				claim.setSignFileKey2("ceo_stamp");
				claim.setSignFileUrl2("insurance_device/");
				claim.setSignFileOrgName2("ceo_stamp.png");
			} else if (userSign != null) {
				// 가맹점: 사용자 서명
				claim.setSignFileKey2(userSign.getFileKey());
				claim.setSignFileUrl2(userSign.getFileUrl());
				claim.setSignFileOrgName2(userSign.getFileOrgname());
			} else {
				claim.setSignFileKey2("");
				claim.setSignFileUrl2("");
				claim.setSignFileOrgName2("");
			}
		}

		// delegateSign2: delegate 값과 무관하게 항상 D모드 서명 설정
		if (franchise != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
			claim.setDelegateSignFileKey2("ceo_stamp");
			claim.setDelegateSignFileUrl2("insurance_device/");
		} else if (userSign != null) {
			claim.setDelegateSignFileKey2(userSign.getFileKey());
			claim.setDelegateSignFileUrl2(userSign.getFileUrl());
		} else {
			claim.setDelegateSignFileKey2("");
			claim.setDelegateSignFileUrl2("");
		}

		// sign3: 적합관리 제공업소 대표자 서명 (항상 필요)
		if (franchise != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
			claim.setSignFileKey3("ceo_stamp");
			claim.setSignFileUrl3("insurance_device/");
			claim.setSignFileOrgName3("ceo_stamp.png");
		} else if (userSign != null) {
			// 가맹점: 사용자 서명
			claim.setSignFileKey3(userSign.getFileKey());
			claim.setSignFileUrl3(userSign.getFileUrl());
			claim.setSignFileOrgName3(userSign.getFileOrgname());
		} else {
			claim.setSignFileKey3("");
			claim.setSignFileUrl3("");
			claim.setSignFileOrgName3("");
		}

		this.suitableManagementClaimThird = claim;
	}

	public void setInsuranceSuitableManagementClaimFourth(
			CustomerRes customer,
			ProductDetailResponse product,
			GetSaleDetailRes sale,
			Franchise franchise,
			com.hanahearing.domain.OrdersItem ordersItem,
			BankCode franchiseBankCode,
			String manufacturerBusinessNumber,
			String personalPayment,
			String serviceAmount,
			String claimAmount,
			UserFile userSign) {

		InsuranceSuitableManagementClaimFourth claim = new InsuranceSuitableManagementClaimFourth();
		claim.setInsuranceDocumentId(this.insuranceDocumentId);

		// form1 설정 - 급여를 받은 사람 (Forms 1-3: Customer, Product, Franchise)
		if (customer != null && customer.getCustomerInfo() != null) {
			var customerInfo = customer.getCustomerInfo();
			claim.setForm1Name(customerInfo.getName() != null ? customerInfo.getName() : "");
			// 생년월일을 주민번호 형식(YYMMDD)으로 포맷
			var yyMMdd = new SimpleDateFormat("yyMMdd");
			claim.setForm1Jumin(customerInfo.getBirth() != null ?
					yyMMdd.format(customerInfo.getBirth()) + "-" : "");

			// 목록에서 기본 전화번호 조회
			var defaultPhone = customer.getCustomerPhoneNumberList() != null ?
					customer.getCustomerPhoneNumberList().stream()
							.filter(phone -> phone != null && phone.getDefaultFlag() != null
									&& phone.getDefaultFlag())
							.findFirst()
							.orElse(null) : null;
			claim.setForm1Phone(defaultPhone != null && defaultPhone.getNumber() != null ?
					defaultPhone.getNumber() : "");
		}

		// form2 설정 - 보청기 정보
		if (product != null && sale != null) {
			var productDetail = product.getProductDetailData();
			var saleBasic = sale.getBasicData();

			if (productDetail != null) {
				claim.setForm2Model(
						productDetail.getProductName() != null ? productDetail.getProductName() : "");
				claim.setForm2Comp(
						productDetail.getManufacturerName() != null ? productDetail.getManufacturerName() : "");
				claim.setForm2Jejo(
						productDetail.getSerialNumberList() != null ? productDetail.getSerialNumberList() : "");
				// 제조업체 사업자번호 설정 (확장된 기능)
				claim.setForm2CorpNo(manufacturerBusinessNumber != null ? manufacturerBusinessNumber : "");
			}

			// OrdersItem에서 earSide 정보 설정
			if (ordersItem != null && ordersItem.getEarSide() != null) {
				claim.setForm2RL(ordersItem.getEarSide().substring(0, 1));
			}

			if (saleBasic != null && saleBasic.getSaleDate() != null) {
				claim.setForm2BuyDt(saleBasic.getSaleDate());
			}
		}

		// form3 설정 - 적합관리 제공업소
		if (franchise != null) {
			claim.setForm3Name(
					franchise.getDocumentCenterName() != null ? franchise.getDocumentCenterName() : "");
			claim.setForm3CorpNo(
					franchise.getRegistrationNumber() != null ? franchise.getRegistrationNumber() : "");
			claim.setForm3Ceo(franchise.getName() != null ? franchise.getName() : "");

			// address1과 address2 결합
			String address = "";
			if (franchise.getAddress1() != null) {
				address = franchise.getAddress1();
				if (franchise.getAddress2() != null) {
					address += " " + franchise.getAddress2();
				}
			}
			claim.setForm3Addr(address);
			claim.setForm3Phone(franchise.getPhone() != null ? franchise.getPhone() : "");
		}

		// form4 설정 - 적합관리 차수 (실제 데이터에서 계산)
		claim.setForm4Chasu("4");

		// form5 설정 - 적합관리 업소 변경
		claim.setForm5Change(""); // 기본값: 변경 없음
		claim.setForm5Option(""); // 변경 옵션 기본 빈값

		// form6 설정 - 적합관리 일자 (실제 제출일 데이터 사용)
		DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

		claim.setForm6Dt1(this.submitDt1 != null ? this.submitDt1.format(dateFormatter) : "");
		claim.setForm6Dt2(this.submitDt2 != null ? this.submitDt2.format(dateFormatter) : "");
		claim.setForm6Dt3(this.submitDt3 != null ? this.submitDt3.format(dateFormatter) : "");
		claim.setForm6Dt4(this.submitDt4 != null ? this.submitDt4.format(dateFormatter) : "");

		// form7 설정 - 적합관리 서비스 내용 (기본 서비스 내용)
		claim.setForm7Text1("1. 보청기 사용 및 관리에 관한 상담");
		claim.setForm7Text2("2. 청각평가");
		claim.setForm7Text3("3. 보청기 조절");
		claim.setForm7Text4("4. 청능훈련 (선택)");

		claim.setForm7OX1(""); // 1번 서비스 수행됨
		claim.setForm7OX2(""); // 2번 서비스 수행됨
		claim.setForm7OX3(""); // 3번 서비스 수행됨
		claim.setForm7OX4(""); // 4번 서비스 수행됨

		// 서비스 담당자 정보 (가맹점 대표자명으로 설정)
		String serviceName =
				(franchise != null && franchise.getName() != null) ? franchise.getName() : "";
		claim.setForm7Name1(serviceName);
		claim.setForm7Name2(serviceName);
		claim.setForm7Name3(serviceName);
		claim.setForm7Name4(serviceName);
		claim.setForm7Name(serviceName); // 총 담당자

		// form8-10 설정 - 서비스 금액, 본인부담액, 청구금액 (Forms 8-10: Service amount, personal payment, claim amount)
		claim.setForm8Price("50000");
		claim.setForm9MySpend(personalPayment);
		claim.setForm10Charge(claimAmount);

		// form11 설정 - 수령계좌 정보 (Forms 11-12: Bank account, claimant info)
		if (franchiseBankCode != null) {
			claim.setForm11Option("2"); // 기본: 2
			claim.setForm11Bank(franchiseBankCode.getName() != null ? franchiseBankCode.getName() : "");

			// 가맹점 계좌 정보
			if (franchise != null) {
				claim.setForm11Account(franchise.getRefundBank() != null ? franchise.getRefundBank() : "");
				claim.setForm11AccountName(
						franchise.getDocumentCenterName() != null ? franchise.getDocumentCenterName() : "");
				claim.setForm11JuminCorpNo(
						franchise.getRegistrationNumber() != null ? franchise.getRegistrationNumber() : "");
			}
		}

		// form12 설정 - 청구인 정보 (가맹점 대표자 정보로 설정)
		if (franchise != null) {
			claim.setForm12Name(franchise.getName() != null ? franchise.getName() : "");
			claim.setForm12Jumin(""); // 개인정보보호를 위해 빈값
			claim.setForm12Relation("대표자"); // 관계: 대표자
			claim.setForm12Phone(franchise.getPhone() != null ? franchise.getPhone() : "");
			claim.setForm12Ceo(franchise.getName() != null ? franchise.getName() : "");
		}

		// 문서 작성일 설정 (현재 날짜)
		LocalDate currentDate = LocalDate.now();
		claim.setDateyyyy(String.valueOf(currentDate.getYear()));
		claim.setDatemm(String.format("%02d", currentDate.getMonthValue()));
		claim.setDatedd(String.format("%02d", currentDate.getDayOfMonth()));

		// 서명자명 설정 (가맹점 대표자명)
		if (franchise != null && franchise.getName() != null) {
			claim.setSignName(franchise.getName());
		}

		// sign2, sign3 초기 설정
		// sign2: 청구인 서명 (본인청구 M) 또는 대표자 서명 (위임 D)
		if ("M".equals(this.delegate)) {
			// 본인청구: 청구인 서명 (프론트에서 업로드 필요)
			claim.setSignFileKey2("");
			claim.setSignFileUrl2("");
			claim.setSignFileOrgName2("");
		} else {
			// 위임: 대표자 서명
			if (franchise != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
				claim.setSignFileKey2("ceo_stamp");
				claim.setSignFileUrl2("insurance_device/");
				claim.setSignFileOrgName2("ceo_stamp.png");
			} else if (userSign != null) {
				// 가맹점: 사용자 서명
				claim.setSignFileKey2(userSign.getFileKey());
				claim.setSignFileUrl2(userSign.getFileUrl());
				claim.setSignFileOrgName2(userSign.getFileOrgname());
			} else {
				claim.setSignFileKey2("");
				claim.setSignFileUrl2("");
				claim.setSignFileOrgName2("");
			}
		}

		// delegateSign2: delegate 값과 무관하게 항상 D모드 서명 설정
		if (franchise != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
			claim.setDelegateSignFileKey2("ceo_stamp");
			claim.setDelegateSignFileUrl2("insurance_device/");
		} else if (userSign != null) {
			claim.setDelegateSignFileKey2(userSign.getFileKey());
			claim.setDelegateSignFileUrl2(userSign.getFileUrl());
		} else {
			claim.setDelegateSignFileKey2("");
			claim.setDelegateSignFileUrl2("");
		}

		// sign3: 적합관리 제공업소 대표자 서명 (항상 필요)
		if (franchise != null && "hh".equalsIgnoreCase(franchise.getFranchiseCode())) {
			claim.setSignFileKey3("ceo_stamp");
			claim.setSignFileUrl3("insurance_device/");
			claim.setSignFileOrgName3("ceo_stamp.png");
		} else if (userSign != null) {
			// 가맹점: 사용자 서명
			claim.setSignFileKey3(userSign.getFileKey());
			claim.setSignFileUrl3(userSign.getFileUrl());
			claim.setSignFileOrgName3(userSign.getFileOrgname());
		} else {
			claim.setSignFileKey3("");
			claim.setSignFileUrl3("");
			claim.setSignFileOrgName3("");
		}

		this.suitableManagementClaimFourth = claim;
	}

	public void setInsuranceDeviceAuthorization(
			CustomerRes customer,
			ProductDetailResponse product,
			GetSaleDetailRes sale,
			Franchise franchise) {

		InsuranceDeviceAuthorization auth = new InsuranceDeviceAuthorization();
		auth.setInsuranceDocumentId(this.insuranceDocumentId);
		auth.setCreatedAt(LocalDateTime.now());

		// 1. 위임인 정보 설정 (고객 정보)
		if (customer != null && customer.getCustomerInfo() != null) {
			var customerInfo = customer.getCustomerInfo();
			auth.setForm1Name(customerInfo.getName() != null ? customerInfo.getName() : "");

			// 주민번호 형식으로 생년월일 설정
			var yyMMdd = new SimpleDateFormat("yyMMdd");
			auth.setForm1Jumin(customerInfo.getBirth() != null ?
					yyMMdd.format(customerInfo.getBirth()) + "-" : "");

			// 기본 전화번호 조회
			var defaultPhone = customer.getCustomerPhoneNumberList() != null ?
					customer.getCustomerPhoneNumberList().stream()
							.filter(phone -> phone != null && phone.getDefaultFlag() != null
									&& phone.getDefaultFlag())
							.findFirst()
							.orElse(null) : null;
			auth.setForm1PhoneNumber(defaultPhone != null && defaultPhone.getNumber() != null ?
					defaultPhone.getNumber() : "");

			// 문자메시지 수신동의 기본값
			auth.setForm1SmsAgree(false);

			// 법정대리인 정보는 빈값으로 초기화 (필요시 추후 입력)
			auth.setForm1LegalName("");
			auth.setForm1LegalBirthDate("");
			auth.setForm1LegalRelation("");
		}

		// 2. 보조기기 판매업자 정보 설정 (가맹점 정보)
		if (franchise != null) {
			auth.setForm2Name(
					franchise.getDocumentCenterName() != null ? franchise.getDocumentCenterName() : "");
			auth.setForm2BusinessNumber(
					franchise.getRegistrationNumber() != null ? franchise.getRegistrationNumber() : "");
			auth.setForm2OwnerName(franchise.getName() != null ? franchise.getName() : "");
			auth.setForm2PhoneNumber(franchise.getPhone() != null ? franchise.getPhone() : "");
		}

		// 3. 위임사항 설정 (기본 문구)
		auth.setForm3Remark("");

		// 계약일 설정 (판매일로 설정)
		if (sale != null && sale.getBasicData() != null && sale.getBasicData().getSaleDate() != null) {
			String saleDate = sale.getBasicData().getSaleDate();
			// yyyy-mm-dd 형식만 추출 (처음 10자리)
			String formattedDate = saleDate.length() >= 10 ? saleDate.substring(0, 10) : saleDate;
			auth.setContractDt(formattedDate);
		} else {
			auth.setContractDt("");
		}

		// 작성일 설정 (현재 날짜)
		LocalDate currentDate = LocalDate.now();
		DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
		auth.setWrittenDate(currentDate.format(dateFormatter));

		this.authorization = auth;
	}

	/**
	 * 파일 정보를 담는 내부 클래스
	 */
	@Getter
	@Setter
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class FileInfo {

		@Schema(description = "파일 ID")
		private Long insuranceDeviceFileId;

		@Schema(description = "파일 키")
		private String fileKey;

		@Schema(description = "파일 URL")
		private String fileUrl;

		@Schema(description = "원본 파일명")
		private String fileOrgName;

		@Schema(description = "생성 일자")
		private LocalDateTime createdAt;

		@Schema(description = "수정 일자")
		private LocalDateTime updatedAt;
	}


}
