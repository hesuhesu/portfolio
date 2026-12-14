package com.hanahearing.inventory.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "재고 상태/구분 변경 이력 응답 DTO")
public class InventoryHistoryResponse {

    @Schema(description = "재고 이력 데이터")
    private List<InventoryHistoryData> datas;
    @Schema(description = "총 개수")
    private Long total;
}
