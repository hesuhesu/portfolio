package com.hanahearing.product.tree.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class TreeDataRow {

	// 상위 노드 (제조사)
	private Long id;
	private String name;
	private String categoryCode;
	private String type; // 항상 "manufacturer"
	private Long upperId; // 항상 null
	private String createdAt;
	private String updatedAt;

	// 하위 노드
	private Long lowerId;
	private String lowerName;
	private String lowerCategoryCode;
	private String lowerType; //
	private Long lowerUpperId; // manufacturer_id
	private String lowerUpperName; // manufacturer_name
	private Boolean lowerIsDeleted;
	private String lowerCreatedAt;
	private String lowerUpdatedAt;

	@Schema(description = "보조금 가능 여부")
	private Boolean canSubsidy;
}
