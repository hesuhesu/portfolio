package com.material.admin.account.dto.req;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UpdUstatusAccount {

	@Schema(description = "상태변경 uid string []")
    private String[] uidList;

	@Schema(description = "변경할 상태 1 : 승인, 2: 반려")
    private String ustatus;
}


