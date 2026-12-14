package com.hanahearing.franchise.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.Data;

/** 가맹점 관리 — 포인트 환전 신청 목록 행 */
@Data
public class FranchisePointCashExchangeInfo {

	private Long pointCashExchangeId;

	private LocalDateTime requestedAt;

	private int franchiseId;

	private String centerName;

	private Long customerId;

	private String customerName;
	private String customerAlias;

	private Long exchangePoints;

	private String bank;

	private String accountName;

	private String accountNumber;

	@Schema(description = "신청 상태 — REQUESTED 등")
	private String status;

}
