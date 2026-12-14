package com.material.admin.company.dto.req;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UpdStatusCompanyReq {
	
	@Schema(description = "회사 활성화/비활성화")
    @NotBlank(message = "1:활성화, 2:비활성화")
    private String status;

}
