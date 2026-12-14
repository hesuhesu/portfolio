package com.hanahearing.product.tree.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class CategoryTreeNode {

	@Schema(description = "id -> type이 category일 경우 product_category 테이블의 product_category_id," +
			"type이 manufacturer일 경우 manufacturer 테이블의 manufacturer_id" +
			"type이 platform일 경우 platform 테이블의 platform_id" +
			"type이 output일 경우 hearing_aid_output 테이블의 hearing_aid_output_id" +
			"type이 type일 경우 hearing_aid_type 테이블의 hearing_aid_type_id")
	private Long id;
	@Schema(description = "이름")
	private String name;
	@Schema(description = "depth")
	private Integer depth;
	@Schema(description = "상위 카테고리 ID type이 category일 경우 상위 카테고리 없음,\" +\n" +
			"            \"type이 manufacturer일 경우 product_category 테이블의 product_category_id\" +\n" +
			"            \"type이 platform일 경우 manufacturer 테이블의 manufacturer_id\" +\n" +
			"            \"type이 output일 경우 manufacturer 테이블의 manufacturer_id\" +\n" +
			"            \"type이 type일 경우 hmanufacturer 테이블의 manufacturer_id")
	private Long upperId;
	@Schema(description = "상위 카테고리 명")
	private String upperName;
	@Schema(description = "하위 카테고리 존재 여부")
	private Boolean existLower;
	@Schema(description = "하위의 하위 카테고리 존재 여부")
	private Boolean existLowerLower;
	@Schema(description = "타입")
	private String type;
	@Schema(description = "분류코드")
	private String categoryCode;
	@Schema(description = "생성일")
	private String createdAt;
	@Schema(description = "수정일")
	private String updatedAt;
	@Schema(description = "보조금 가능 여부")
	private Boolean canSubsidy;
	@Schema(description = "하위 카테고리 리스트")
	private List<CategoryTreeNode> lowerCategoryList;

}
