package com.hanahearing.hqinvoice.dto;


import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.Data;

@Data
public class SearchHqInvoiceReq extends PaginationReq {

	@Schema(description = "담당 매장 ID")
	private Integer franchiseId;

	@Schema(description = "검색어 (브랜드/내용)")
	private String keyword;

	@Schema(description = "구분/ 0.전체, 1.주문, 2.수리, 3기타")
	private String type;

	@Schema(description = "시작일 (yyyy-MM-dd)", example = "2025-01-01")
	@NotNull(message = "시작 기간은 필수입니다.")
	private String fromDate;

	@Schema(description = "종료일 (yyyy-MM-dd)", example = "2025-12-31")
	@NotNull(message = "종료 기간은 필수입니다.")
	private String toDate;

	@Schema(description = "납부 여부")
	private Boolean isActive;


}
