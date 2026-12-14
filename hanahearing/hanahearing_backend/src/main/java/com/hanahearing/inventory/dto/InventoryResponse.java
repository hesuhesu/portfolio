package com.hanahearing.inventory.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "재고 조회 응답 DTO")
public class InventoryResponse {

    @Schema(description = "재고 리스트")
    private List<InventoryResponseData> data;

    @Schema(description = "총 개수")
    private Long total;

}
