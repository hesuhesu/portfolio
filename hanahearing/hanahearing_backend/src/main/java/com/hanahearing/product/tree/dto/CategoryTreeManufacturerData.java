package com.hanahearing.product.tree.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class CategoryTreeManufacturerData {
    @Schema(description = "제조사 ID")
    private Integer manufacturerId;

    @Schema(description = "제조사명")
    private String manufacturerName;

    public CategoryTreeManufacturerData(Integer manufacturerId, String manufacturerName) {
        this.manufacturerId = manufacturerId;
        this.manufacturerName = manufacturerName;
    }
}
