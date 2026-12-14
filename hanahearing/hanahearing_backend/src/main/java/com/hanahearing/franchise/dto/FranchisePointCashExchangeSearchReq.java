package com.hanahearing.franchise.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 포인트 환전 신청 목록·엑셀 검색 조건 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FranchisePointCashExchangeSearchReq {

	private int franchiseId;

	private Integer year;

	private Integer month;

}
