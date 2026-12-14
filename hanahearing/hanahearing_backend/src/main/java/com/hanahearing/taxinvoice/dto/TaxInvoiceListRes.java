package com.hanahearing.taxinvoice.dto;

import com.baroservice.ws.PagedTaxInvoiceEx;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 세금계산서 목록 API 응답. 목록 데이터와 이번 조회에 사용된 가맹점 ID를 함께 반환.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "세금계산서 목록 조회 응답")
public class TaxInvoiceListRes {

	@Schema(description = "목록/페이지 정보 및 세금계산서 목록")
	private PagedTaxInvoiceEx list;

	@Schema(description = "이번 조회에 사용된 가맹점 ID (상세 조회 시 사용). 요청이 전체(-1/9999)여도 실제 사용한 첫 번째 barobill의 franchise_id가 반환됨")
	private Integer listFranchiseId;
}
