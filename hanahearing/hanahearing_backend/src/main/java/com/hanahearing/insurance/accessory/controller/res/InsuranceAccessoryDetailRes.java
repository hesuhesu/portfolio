package com.hanahearing.insurance.accessory.controller.res;

import com.hanahearing.customer.dto.CustomerRes;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.InsuranceAuthorization;
import com.hanahearing.domain.InsurancePaymentClaim;
import com.hanahearing.domain.InsuranceStandardContract;
import com.hanahearing.product.dto.response.ProductDetailResponse;
import com.hanahearing.sale.dto.model.SaleDetailItemData;
import com.hanahearing.sale.dto.response.GetSaleDetailRes;
import io.swagger.v3.oas.annotations.media.Schema;
import java.text.NumberFormat;
import java.text.SimpleDateFormat;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

/**
 * 보험 보조기기 청구 상세 정보 DTO 모든 관련 테이블의 정보를 조인하여 한 번에 조회
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InsuranceAccessoryDetailRes {

	// === 기본 정보 (InsuranceAccessory) ===
	@Schema(description = "보험 보조기기 청구 ID")
	private Long insuranceDocumentId;

	@Schema(description = "판매 ID")
	private Long saleId;
	private Long productId;
	private Long franchiseId;
	private String productName;

	@Schema(description = "고객 ID")
	private Long customerId;
	private String customerName;
	private String customerAlias;

	@Schema(description = "생성 일자")
	private LocalDateTime createdAt;

	@Schema(description = "수정 일자")
	private LocalDateTime updatedAt;

	// === 파일 정보 (InsuranceAccessoryFile) - 각 파일 타입별 개별 필드 ===
	@Schema(description = "처방전 파일")
	private FileInfo prescriptionFile;
	@Schema(description = "처방전 파일 목록")
	private List<FileInfo> prescriptionFiles;

	@Schema(description = "처방전 검사지 파일")
	private FileInfo prescriptionTestFile;
	@Schema(description = "처방전 검사지 파일 목록")
	private List<FileInfo> prescriptionTestFiles;

	@Schema(description = "본인부담 영수증 파일")
	private FileInfo paymentReceiptFile;
	@Schema(description = "본인부담 영수증 파일 목록")
	private List<FileInfo> paymentReceiptFiles;

	@Schema(description = "세금계산서 파일")
	private FileInfo taxInvoiceFile;
	@Schema(description = "세금계산서 파일 목록")
	private List<FileInfo> taxInvoiceFiles;

	@Schema(description = "보청기 바코드 파일")
	private FileInfo hearingAidBarcodeFile;
	@Schema(description = "보청기 바코드 파일 목록")
	private List<FileInfo> hearingAidBarcodeFiles;

	@Schema(description = "신분증 파일")
	private FileInfo identificationFile;
	@Schema(description = "신분증 파일 목록")
	private List<FileInfo> identificationFiles;

	@Schema(description = "검수확인서 파일")
	private FileInfo inspectionConfirmationFile;
	@Schema(description = "검수확인서 파일 목록")
	private List<FileInfo> inspectionConfirmationFiles;

	@Schema(description = "검수확인서 검사지 파일")
	private FileInfo inspectionConfirmationTestFile;
	@Schema(description = "검수확인서 검사지 파일 목록")
	private List<FileInfo> inspectionConfirmationTestFiles;

	@Schema(description = "기타서류 파일")
	private FileInfo otherDocumentsFile;
	@Schema(description = "기타서류 파일 목록")
	private List<FileInfo> otherDocumentsFiles;

	@Schema(description = "지급청구서 파일")
	private FileInfo paymentClaimFile;

	@Schema(description = "표준계약서 파일")
	private FileInfo standardContractFile;

	@Schema(description = "위임장 파일")
	private FileInfo authorizationFile;

	// === 지급청구서 정보 (InsurancePaymentClaim) ===
	@Schema(description = "지급청구서 정보")
	private InsurancePaymentClaim paymentClaim;

	// === 표준계약서 정보 (InsuranceStandardContract) ===
	@Schema(description = "표준계약서 정보")
	private InsuranceStandardContract standardContract;

	// === 위임장 정보 (InsuranceAuthorization) ===
	@Schema(description = "위임장 정보")
	private InsuranceAuthorization authorization;

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@SuperBuilder
	public static class FileInfo {

		@Schema(description = "파일 ID")
		protected Long insuranceDeviceFileId;

		@Schema(description = "파일 키")
		protected String fileKey;

		@Schema(description = "파일 URL")
		protected String fileUrl;

		@Schema(description = "원본 파일명")
		protected String fileOrgName;

		@Schema(description = "생성 일자")
		protected LocalDateTime createdAt;

		@Schema(description = "수정 일자")
		protected LocalDateTime updatedAt;
	}

	public void setInsurancePaymentClaim(CustomerRes customer, ProductDetailResponse product,
			GetSaleDetailRes sale, Franchise franchise) {
		if (this.paymentClaim == null) {
			this.paymentClaim = new InsurancePaymentClaim();
			this.paymentClaim.setInsuranceDocumentId(this.insuranceDocumentId);
		}

		// Null 안전성 검사
		if (customer == null || product == null || sale == null || franchise == null) {
			return;
		}

		var defaultPhone = customer.getCustomerPhoneNumberList() != null ?
				customer.getCustomerPhoneNumberList().stream()
						.filter(
								phone -> phone != null && phone.getDefaultFlag() != null && phone.getDefaultFlag())
						.findFirst()
						.orElse(null) : null;
		var info = customer.getCustomerInfo();

		if (info == null) {
			return;
		}

		var yyMMdd = new SimpleDateFormat("yyMMdd");
		var yyyyMMddDash = new SimpleDateFormat("yyyy-MM-dd");
		var yyyyMMddHHmmssDash = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

		// Form1: 수급자 정보
		this.paymentClaim.setForm1Name(info.getName() != null ? info.getName() : ""); // 수급자 성명
		this.paymentClaim.setForm1Jumin(info.getBirth() != null ?
				yyMMdd.format(info.getBirth()) + "-" : ""); // 주민번호 앞자리
		this.paymentClaim.setForm1Tel(""); // 자택번호 없음
		this.paymentClaim.setForm1Phone(defaultPhone != null && defaultPhone.getNumber() != null ?
				defaultPhone.getNumber() : ""); // 휴대전화
		this.paymentClaim.setForm1Disable(""); // 장애명 미입력
		this.paymentClaim.setForm1DisableDegree(
				info.getDisability() != null ? info.getDisability() : ""); // 장애 정도

		// Form2: 보조기기 정보
		var productDetail = product.getProductDetailData();
		var saleBasic = sale.getBasicData();

		if (productDetail != null && saleBasic != null) {
			this.paymentClaim.setForm2Name(productDetail.getProductName() != null ?
					productDetail.getProductName() : ""); // 제품명
			try {
				this.paymentClaim.setForm2BuyDt(saleBasic.getSaleDate() != null ?
						yyyyMMddDash.format(yyyyMMddHHmmssDash.parse(saleBasic.getSaleDate())) : ""); // 구입일
			} catch (Exception e) {
				this.paymentClaim.setForm2BuyDt("");
			}
			this.paymentClaim.setForm2Model(productDetail.getStandardName() != null ?
					productDetail.getStandardName() :
					(productDetail.getProductCode() != null ? productDetail.getProductCode() : "")); // 모델명
			this.paymentClaim.setForm2Company(productDetail.getManufacturerName() != null ?
					productDetail.getManufacturerName() : ""); // 제조업체
			this.paymentClaim.setForm2MadeDt(""); // 제조일 미입력
			this.paymentClaim.setForm2Serial(productDetail.getSerialNumberList() != null ?
					productDetail.getSerialNumberList() : ""); // 제조번호
			this.paymentClaim.setForm2Code(""); // 표준코드 미입력
		}

		// Form3: 가족 청구인 정보 (빈 값)
		this.paymentClaim.setForm3Name("");
		this.paymentClaim.setForm3Jumin("");
		this.paymentClaim.setForm3Relation("");
		this.paymentClaim.setForm3Tel("");
		this.paymentClaim.setForm3Phone("");

		// Form3: 판매업자 정보
		this.paymentClaim.setForm3CompanyName(franchise.getDocumentCenterName() != null ?
				franchise.getDocumentCenterName() : "");
		this.paymentClaim.setForm3CompanyNumber(franchise.getRegistrationNumber() != null ?
				franchise.getRegistrationNumber() : "");
		this.paymentClaim.setForm3Representative(franchise.getName() != null ?
				franchise.getName() : "");
		this.paymentClaim.setForm3CompanyTel(franchise.getPhone() != null ?
				franchise.getPhone() : "");
		this.paymentClaim.setForm3CompanyPhone(franchise.getPhone() != null ?
				franchise.getPhone() : "");

		// Form4: 구입처 정보
		this.paymentClaim.setForm4Name(franchise.getDocumentCenterName() != null ?
				franchise.getDocumentCenterName() : "");
		this.paymentClaim.setForm4Representative(franchise.getName() != null ?
				franchise.getName() : "");
		this.paymentClaim.setForm4Number(franchise.getRegistrationNumber() != null ?
				franchise.getRegistrationNumber() : "");
		this.paymentClaim.setForm4Tel(franchise.getPhone() != null ?
				franchise.getPhone() : "");
		this.paymentClaim.setForm4Address(
				(franchise.getAddress1() != null ? franchise.getAddress1() : "") +
						(franchise.getAddress2() != null ? " " + franchise.getAddress2() : ""));

		// Form5~9: 금액 정보
		this.paymentClaim.setForm5Standard1(""); // 기준액1
		this.paymentClaim.setForm5Standard2(""); // 기준액2
		this.paymentClaim.setForm5Standard3(""); // 기준액3
		this.paymentClaim.setForm5Standard4(""); // 기준액4
		this.paymentClaim.setForm6Notice1(""); // 고시금액1
		this.paymentClaim.setForm6Notice2(""); // 고시금액2
		this.paymentClaim.setForm6Notice3(""); // 고시금액3
		this.paymentClaim.setForm6Notice4(""); // 고시금액4
		this.paymentClaim.setForm7Amount1(""); // 실구입금액1
		this.paymentClaim.setForm7Amount2(""); // 실구입금액2
		this.paymentClaim.setForm7Amount3(""); // 실구입금액3
		this.paymentClaim.setForm7Amount4(""); // 실구입금액4
		this.paymentClaim.setForm8Amount1(""); // 본인부담금1
		this.paymentClaim.setForm8Amount2(""); // 본인부담금2
		this.paymentClaim.setForm8Amount3(""); // 본인부담금3
		this.paymentClaim.setForm8Amount4(""); // 본인부담금4
		this.paymentClaim.setForm9Amount1(""); // 청구금액1
		this.paymentClaim.setForm9Amount2(""); // 청구금액2
		this.paymentClaim.setForm9Amount3(""); // 청구금액3
		this.paymentClaim.setForm9Amount4(""); // 청구금액4

		// Form10: 계좌 정보
		this.paymentClaim.setForm10Bank("");
		this.paymentClaim.setForm10Account("");
		this.paymentClaim.setForm10Owner("");
		this.paymentClaim.setForm10AccountType(InsurancePaymentClaim.AccountType.BENEFICIARY);

		// Form11: 청구인 정보 (기본적으로 수급자)
		this.paymentClaim.setForm11Name(info.getName() != null ? info.getName() : "");
		this.paymentClaim.setForm11Jumin(info.getBirth() != null ?
				yyMMdd.format(info.getBirth()) + "-" : "");
		this.paymentClaim.setForm11Relation("본인");
		this.paymentClaim.setForm11Phone(defaultPhone != null && defaultPhone.getNumber() != null ?
				defaultPhone.getNumber() : "");
		this.paymentClaim.setForm11Date(yyyyMMddDash.format(new java.util.Date()));
	}

	public void setInsuranceStandardContract(CustomerRes customer,
			Map<String, ProductDetailResponse> products, GetSaleDetailRes sale, Franchise franchise) {

		if (this.standardContract == null) {
			this.standardContract = new InsuranceStandardContract();
			this.standardContract.setInsuranceDocumentId(this.insuranceDocumentId);
		}

		// Null 안전성 검사
		if (customer == null || sale == null || franchise == null) {
			return;
		}

		var defaultPhone = customer.getCustomerPhoneNumberList() != null ?
				customer.getCustomerPhoneNumberList().stream()
						.filter(
								phone -> phone != null && phone.getDefaultFlag() != null && phone.getDefaultFlag())
						.findFirst()
						.orElse(null) : null;
		var info = customer.getCustomerInfo();

		if (info == null) {
			return;
		}

		var yyyyMMddDash = new SimpleDateFormat("yyyy-MM-dd");
		var yyyyMMddHHmmssDash = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");

		// 보청기 정보
		int totalPrice = 0;
		for (SaleDetailItemData data : sale.getItemDataList()) {
			if (data.getSide().equals("Rt")) {
				ProductDetailResponse product = products.get("Rt");

				standardContract.setRightModel(product.getProductDetailData().getProductName());

				switch (franchise.getFranchiseCode()) {
					case "G":
						standardContract.setRightPrice(formatWithCommas(
								product.getProductDetailData().getFranchisePrice()));
						totalPrice +=
								(int) (Integer.parseInt(data.getPayAmount()) * product.getProductDetailData()
										.getFranchisePrice());
						break;
					case "S":
						standardContract.setRightPrice(formatWithCommas(
								product.getProductDetailData().getNewFranchisePrice()));
						totalPrice +=
								(int) (Integer.parseInt(data.getPayAmount()) * product.getProductDetailData()
										.getNewFranchisePrice());
						break;
					case "SP1":
						standardContract.setRightPrice(formatWithCommas(
								product.getProductDetailData().getSpecialPrice1()));
						totalPrice +=
								(int) (Integer.parseInt(data.getPayAmount()) * product.getProductDetailData()
										.getSpecialPrice1());
						break;
					case "SP2":
						standardContract.setRightPrice(formatWithCommas(
								product.getProductDetailData().getSpecialPrice2()));
						totalPrice +=
								(int) (Integer.parseInt(data.getPayAmount()) * product.getProductDetailData()
										.getSpecialPrice2());
						break;
				}

				standardContract.setRightManufacturer(
						product.getProductDetailData().getManufacturerName());
				standardContract.setRightType(product.getProductDetailData().getHearingAidTypeKorName());
			} else if (data.getSide().equals("Lt")) {
				ProductDetailResponse product = products.get("Lt");
				standardContract.setLeftModel(product.getProductDetailData().getProductName());

				switch (franchise.getFranchiseCode()) {
					case "G":
						standardContract.setLeftPrice(formatWithCommas(
								product.getProductDetailData().getFranchisePrice()));
						totalPrice +=
								(int) (Integer.parseInt(data.getPayAmount()) * product.getProductDetailData()
										.getFranchisePrice());
						break;
					case "S":
						standardContract.setLeftPrice(formatWithCommas(
								product.getProductDetailData().getNewFranchisePrice()));
						totalPrice +=
								(int) (Integer.parseInt(data.getPayAmount()) * product.getProductDetailData()
										.getNewFranchisePrice());
						break;
					case "SP1":
						standardContract.setLeftPrice(formatWithCommas(
								product.getProductDetailData().getSpecialPrice1()));
						totalPrice +=
								(int) (Integer.parseInt(data.getPayAmount()) * product.getProductDetailData()
										.getSpecialPrice1());
						break;
					case "SP2":
						standardContract.setLeftPrice(formatWithCommas(
								product.getProductDetailData().getSpecialPrice2()));
						totalPrice +=
								(int) (Integer.parseInt(data.getPayAmount()) * product.getProductDetailData()
										.getSpecialPrice2());
						break;
				}

				standardContract.setLeftManufacturer(
						product.getProductDetailData().getManufacturerName());
				standardContract.setLeftType(product.getProductDetailData().getHearingAidTypeKorName());
			}
		}

		standardContract.setTotal(
				totalPrice == 0 ? "0" : formatWithCommas((long) totalPrice));

		// 계약일: 판매일 기준
		var saleBasic = sale.getBasicData();
		try {
			this.standardContract.setContractDt(
					saleBasic != null && saleBasic.getSaleDate() != null ?
							yyyyMMddDash.format(yyyyMMddHHmmssDash.parse(saleBasic.getSaleDate())) : "");
		} catch (Exception e) {
			this.standardContract.setContractDt("");
		}

		// Form1: 수급자 정보
		this.standardContract.setForm1Name(info.getName() != null ? info.getName() : ""); // 성명
		this.standardContract.setForm1BirthDate(info.getBirth() != null ?
				yyyyMMddDash.format(info.getBirth()) : ""); // 생년월일
		this.standardContract.setForm1PhoneNumber(
				defaultPhone != null && defaultPhone.getNumber() != null ?
						defaultPhone.getNumber() : ""); // 연락처

		// 주소 설정
		var defaultAddress = customer.getCustomerAddressList() != null ?
				customer.getCustomerAddressList().stream()
						.filter(
								addr -> addr != null && addr.getDefaultFlag() != null && addr.getDefaultFlag())
						.findFirst()
						.orElse(null) : null;
		this.standardContract.setForm1Address(
				defaultAddress != null && defaultAddress.getAddress() != null ?
						defaultAddress.getAddress() : ""); // 주소

		// Form2: 판매자 정보
		this.standardContract.setForm2Name(franchise.getDocumentCenterName() != null ?
				franchise.getDocumentCenterName() : ""); // 업소명
		this.standardContract.setForm2BusinessNumber(franchise.getRegistrationNumber() != null ?
				franchise.getRegistrationNumber() : ""); // 사업자번호
		this.standardContract.setForm2OwnerName(franchise.getName() != null ?
				franchise.getName() : ""); // 대표자명
		this.standardContract.setForm2PhoneNumber(franchise.getPhone() != null ?
				franchise.getPhone() : ""); // 연락처
		this.standardContract.setForm2Address(
				(franchise.getAddress1() != null ? franchise.getAddress1() : "") +
						(franchise.getAddress2() != null ? " " + franchise.getAddress2() : "")); // 주소

		// Form3: 대리인 정보 (입력 없음)
		this.standardContract.setForm3Name(null);
		this.standardContract.setForm3Relationship(null);
		this.standardContract.setForm3BirthDate(null);
		this.standardContract.setForm3PhoneNumber(null);
		this.standardContract.setForm3Address(null);
	}

	public void setInsuranceAuthorization(CustomerRes customer, GetSaleDetailRes sale,
			Franchise franchise) {
		if (this.authorization == null) {
			this.authorization = new InsuranceAuthorization();
			this.authorization.setInsuranceDocumentId(this.insuranceDocumentId);
		}

		// Null 안전성 검사
		if (customer == null || sale == null || franchise == null) {
			return;
		}

		var defaultPhone = customer.getCustomerPhoneNumberList() != null ?
				customer.getCustomerPhoneNumberList().stream()
						.filter(
								phone -> phone != null && phone.getDefaultFlag() != null && phone.getDefaultFlag())
						.findFirst()
						.orElse(null) : null;
		var info = customer.getCustomerInfo();

		if (info == null) {
			return;
		}

		var yyyyMMddDash = new SimpleDateFormat("yyyy-MM-dd");
		var yyyyMMddHHmmssDash = new SimpleDateFormat("yyyy-MM-dd HH:mm:ss");
		var yyMMdd = new SimpleDateFormat("yyMMdd");

		// 계약일: 판매일 기준
		var saleBasic = sale.getBasicData();
		try {
			this.authorization.setContractDt(saleBasic != null && saleBasic.getSaleDate() != null ?
					yyyyMMddDash.format(yyyyMMddHHmmssDash.parse(saleBasic.getSaleDate())) : "");
		} catch (Exception e) {
			this.authorization.setContractDt("");
		}

		// Form1: 위임인 정보
		this.authorization.setForm1Name(info.getName() != null ? info.getName() : ""); // 성명
		this.authorization.setForm1Jumin(info.getBirth() != null ?
				yyMMdd.format(info.getBirth()) + "-" : ""); // 생년월일
		this.authorization.setForm1PhoneNumber(
				defaultPhone != null && defaultPhone.getNumber() != null ?
						defaultPhone.getNumber() : ""); // 연락처

		// 법정대리인 정보 (미입력)
		this.authorization.setForm1LegalName("");
		this.authorization.setForm1LegalBirthDate("");
		this.authorization.setForm1LegalRelation("");
		this.authorization.setForm1SmsAgree(false); // 기본 false

		// Form2: 판매업자 정보
		this.authorization.setForm2Name(franchise.getDocumentCenterName() != null ?
				franchise.getDocumentCenterName() : "");
		this.authorization.setForm2BusinessNumber(franchise.getRegistrationNumber() != null ?
				franchise.getRegistrationNumber() : "");
		this.authorization.setForm2OwnerName(franchise.getName() != null ?
				franchise.getName() : "");
		this.authorization.setForm2PhoneNumber(franchise.getPhone() != null ?
				franchise.getPhone() : "");

		// Form3: 위임 사항 (미입력)
		this.authorization.setForm3Remark("");

		// 작성일: 현재 날짜
		this.authorization.setWrittenDate(yyyyMMddDash.format(new java.util.Date()));
	}

	private String formatWithCommas(Long totalAmount) {
		if (totalAmount == null) {
			return "0";
		}
		return NumberFormat.getNumberInstance(Locale.KOREA).format(totalAmount);
	}
}