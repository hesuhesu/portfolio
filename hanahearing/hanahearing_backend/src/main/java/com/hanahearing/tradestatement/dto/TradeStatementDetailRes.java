package com.hanahearing.tradestatement.dto;


import static com.hanahearing.statement.utils.StatementUtils.convertAmountToKorean;
import static com.hanahearing.statement.utils.StatementUtils.formatWithCommas;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.TradeStatement;
import com.hanahearing.domain.TradeStatementLine;
import com.hanahearing.domain.TransactionStatementBasic;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
@Builder
@AllArgsConstructor
public class TradeStatementDetailRes {

	@Schema(description = "명세서 ID")
	private Long tradeStatementId;

	@Schema(description = "일련번호 (발행일자 + 시간), 시간은 000000 고정일 수 밖에 없을듯")
	private String documentSerialNo;

	@Schema(description = "가맹점 ID")
	private Integer franchiseId;

	@Schema(description = "가맹점 대표명")
	private String franchiseName;

	@Schema(description = "가맹점명")
	private String centerName;

	@Schema(description = "서류 상호명")
	private String documentCenterName;

	@Schema(description = "현재 날짜")
	private LocalDateTime currentDateTime;

	@Schema(description = "청구 대상 월(해당 월의 1일)")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate statementMonth;

	@Schema(description = "청구 월 말일(해당 월의 말일)")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate endDate;


	public String getCurrentDateTimeString() {
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy년 M월 d일");

		return getCurrentDateTime().format(formatter);
	}

	public String getEndDateString() {
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy년 M월 d일");

		return getEndDate().format(formatter);
	}


	@Schema(description = "개별 결제데이터")
	private List<TradeStatementLine> itemDataList;

	@Schema(description = "총 수량")
	private Integer totalQuantity;

	@Schema(description = "총 공급가액")
	private Long supplyTotal;

	@Schema(description = "총 세액")
	private Long taxTotal;

	@Schema(description = "총 금액")
	private Long amountTotal;

	@Schema(description = "합계금액, 문자열로(,)넣어서")
	private String totalAmountString;

	@Schema(description = "합게금액, 한글 문자열로, 예를들면 십이만이천오백원")
	private String totalAmountKrString;

	@Schema(description = "비고")
	private String remark;

//	공급자 정보

	@Schema(description = "사업자 번호")
	private String businessNumber;

	@Schema(description = "상호")
	private String companyName;

	@Schema(description = "성명")
	private String representativeName;

	@Schema(description = "주소")
	private String companyAddress;

	@Schema(description = "업태")
	private String businessType;

	@Schema(description = "종목")
	private String businessItem;

	@Schema(description = "담당자")
	private String managerName;

	@Schema(description = "연락처")
	private String connectNo;

	@Schema(description = "보청기 로열티 총 금액")
	private Integer royaltyTotal;

	public static TradeStatementDetailRes fromData(
			TradeStatement tradeStatement, Franchise franchise,
			TransactionStatementBasic transactionStatementBasic,
			List<TradeStatementLine> itemDataList) {

		return TradeStatementDetailRes.builder()
				.documentSerialNo(
						tradeStatement.getStatementMonth().format(DateTimeFormatter.BASIC_ISO_DATE) // 20250801
								+ String.format("%05d", tradeStatement.getFranchiseId())
				)
				.franchiseId(franchise.getFranchiseId())
				.franchiseName(franchise.getName())
				.centerName(franchise.getCenterName())
				.documentCenterName(franchise.getDocumentCenterName())
				.currentDateTime(LocalDateTime.now())
				.statementMonth(tradeStatement.getStatementMonth())
				.endDate(
						tradeStatement.getStatementMonth() != null
								? tradeStatement.getStatementMonth()
								.withDayOfMonth(tradeStatement.getStatementMonth().lengthOfMonth())
								: null
				)
				.tradeStatementId(tradeStatement.getTradeStatementId())
				.businessNumber(franchise.getRegistrationNumber())
				.companyName(transactionStatementBasic.getCompanyName())
				.representativeName(transactionStatementBasic.getRepresentativeName())
				.companyAddress(transactionStatementBasic.getCompanyAddress())
				.businessType(transactionStatementBasic.getBusinessType())
				.businessItem(transactionStatementBasic.getBusinessItem())
				.managerName(transactionStatementBasic.getManagerName())
				.connectNo(transactionStatementBasic.getConnectNo())
				.amountTotal(tradeStatement.getAmountTotal())
				.totalAmountString(formatWithCommas(tradeStatement.getAmountTotal()))
				.totalAmountKrString(convertAmountToKorean(tradeStatement.getAmountTotal()))
				.taxTotal(tradeStatement.getTaxTotal())
				.supplyTotal(tradeStatement.getSupplyTotal())
				.totalQuantity(tradeStatement.getTotalQuantity())
				.itemDataList(itemDataList)
				.remark(tradeStatement.getRemark())
				.royaltyTotal(tradeStatement.getRoyaltyTotal())
				.build();
	}

}
