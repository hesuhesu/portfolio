package com.hanahearing.product.dto;

import com.hanahearing.domain.CommonFiles;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductTreeManufacturerLogoFileData extends CommonFiles {

	@Schema(description = "제조사 ID")
	private String manufacturerId;
}