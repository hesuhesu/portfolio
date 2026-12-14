package com.hanahearing.customer.dto;


import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.Data;

@Data
public class SearchCustomerReq extends PaginationReq {


	@Schema(description = "담당 매장 ID")
	private Integer franchiseId;

	@Schema(description = "검색어 (고객이름, 전화번호)")
	private String nameKeyword;

	@Schema(description = "고객 분류 List", example = "1 -구매 , 2 - 미구매, 3 - 체험 착용")
	private List<String> typeList; // 예: ["1", "2"]

	@Schema(description = "활성화 여부")
	private Boolean isActive;

	@Schema(description = "페이지네이션 여부",hidden = true)
	private boolean usePagination = true;

	@Schema(description = "우측 모달 여부")
	private boolean right = false;

	@Schema(description = "전체 여부[우측 모달일 때]")
	private boolean all = false;

	@Schema(description = "정보동의 여부")
	private boolean term = false;

	@Schema(description = "전체 가맹점 조회 여부")
	private boolean allFran = false;

	@Hidden
	@Schema(description = "검색할 매장 IDs")
	private List<Integer> franchiseList;

}
