package com.hanahearing.statement.dto;

import static com.hanahearing.common.utils.DateUtils.removeHyphensFromDate;
import static com.hanahearing.statement.utils.StatementUtils.calculateTotalPurchasePrice;
import static com.hanahearing.statement.utils.StatementUtils.convertAmountToKorean;
import static com.hanahearing.statement.utils.StatementUtils.formatWithCommas;

import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.TransactionStatementBasic;
import com.hanahearing.domain.TransactionStatementHeader;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.concurrent.atomic.AtomicReference;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class TransactionStatementMonthData {

	@Schema(description = "일련번호 (발행일자 + 시간), 시간은 000000 고정일 수 밖에 없을듯")
	private String documentSerialNo;

	@Schema(description = "가맹점 ID")
	private Integer franchiseId;

	@Schema(description = "귀하, 귀하에 들어갈 가맹점명")
	private String franchiseName;

	@Schema(description = "현재 날짜")
	private LocalDateTime currentDateTime;

	public String getCurrentDateTimeString() {
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy년 M월 d일");

		return getCurrentDateTime().format(formatter);
	}

	@Schema(description = "거래 명세서 헤더 ID")
	private Integer transactionStatementHeaderId;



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

	@Schema(description = "합계금액")
	private Long totalAmount;

	@Schema(description = "합계금액, 문자열로(,)넣어서")
	private String totalAmountString;

	@Schema(description = "합게금액, 한글 문자열로, 예를들면 십이만이천오백원")
	private String totalAmountKrString;

	@Schema(description = "개별 결제데이터")
	private List<TransactionStatementPartData> transactionStatementPartDataList;

	@Schema(description = "단가 합")
	public Long getPurchaseUnitPriceSum() {
		AtomicReference<Long> sum = new AtomicReference<>(0L);

		if (!getTransactionStatementPartDataList().isEmpty()) {
			getTransactionStatementPartDataList().forEach(x -> sum.updateAndGet(
					v -> v + (x.getPurchaseUnitPrice() != null ? x.getPurchaseUnitPrice() : 0)));
		}

		return sum.get();
	}

	@Schema(description = "공급가액 합")
	public Long getSupplyTotalPriceSum() {
		AtomicReference<Long> sum = new AtomicReference<>(0L);

		if (!getTransactionStatementPartDataList().isEmpty()) {
			getTransactionStatementPartDataList().forEach(x -> sum.updateAndGet(
					v -> v + (x.getSupplyTotalPrice() != null ? x.getSupplyTotalPrice() : 0)));
		}

		return sum.get();
	}

	@Schema(description = "세액 합")
	public Long getTaxTotalPriceSum() {
		AtomicReference<Long> sum = new AtomicReference<>(0L);

		if (!getTransactionStatementPartDataList().isEmpty()) {
			getTransactionStatementPartDataList().forEach(x -> sum.updateAndGet(
					v -> v + (x.getTaxTotalPrice() != null ? x.getTaxTotalPrice() : 0)));
		}

		return sum.get();
	}

	@Schema(description = "비고")
	private String remark;

	public static TransactionStatementMonthData fromData(
			TransactionStatementHeader transactionStatementHeader, Franchise franchise,
			TransactionStatementBasic transactionStatementBasic,
			List<TransactionStatementPartData> transactionStatementPartDataList) {
		Long totalAmount = calculateTotalPurchasePrice(transactionStatementPartDataList);

		return TransactionStatementMonthData.builder()
				.documentSerialNo(
						removeHyphensFromDate(transactionStatementHeader.getIssueDate()) + "000000")
				.franchiseId(transactionStatementHeader.getFranchiseId())
				.franchiseName(franchise.getName())
				.currentDateTime(LocalDateTime.now())
				.transactionStatementHeaderId(transactionStatementHeader.getTransactionStatementHeaderId())
				.businessNumber(franchise.getRegistrationNumber())
				.companyName(transactionStatementBasic.getCompanyName())
				.representativeName(transactionStatementBasic.getRepresentativeName())
				.companyAddress((franchise.getAddress1()+ " " + franchise.getAddress2()))
				.businessType(transactionStatementBasic.getBusinessType())
				.businessItem(transactionStatementBasic.getBusinessItem())
				.managerName(transactionStatementBasic.getManagerName())
				.connectNo(franchise.getPhone())
				.totalAmount(totalAmount)
				.totalAmountString(formatWithCommas(totalAmount))
				.totalAmountKrString(convertAmountToKorean(totalAmount))
				.transactionStatementPartDataList(transactionStatementPartDataList)
				.remark(transactionStatementHeader.getRemark())
				.build();
	}
}
