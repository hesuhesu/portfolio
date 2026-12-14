
package com.hanahearing.customer.dto.upload;


import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CustomerUploadSearchReq extends PaginationReq {

	@Schema(description = "가맹점 ID", example = "1")
	private Integer franchiseId;

	@Schema(description = "시작일 (yyyy-MM-dd)", example = "2025-01-01")
	private String fromDate;

	@Schema(description = "종료일 (yyyy-MM-dd)", example = "2025-12-31")
	private String toDate;



}
