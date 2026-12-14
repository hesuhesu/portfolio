package com.hanahearing.franchise.dto;


import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class FranchiseUserReq extends PaginationReq {


	@Schema(description = "가맹점 ID, 전체-0")
	private int franchiseId;

	@Schema(description = "삭제 여부")
	private Boolean isDeleted;
}
