package com.hanahearing.account.deposit.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "예치금 입출금 내역 응답 DTO")
public class DepositResponse {

	@Schema(description = "총 개수")
	private Long total;
	@Schema(description = "예치금 입출금 내역 리스트")
	private List<DepositListData> data;
	@Schema(description = "총 입금 금액 / 총 사용 금액 / 총 입금 취소 금액")
	private String sum;
}
