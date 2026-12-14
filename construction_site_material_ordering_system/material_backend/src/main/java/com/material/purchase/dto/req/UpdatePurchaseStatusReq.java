package com.material.purchase.dto.req;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Setter
public class UpdatePurchaseStatusReq {
    @Hidden
    @Schema(description = "변경할 상태")
    private String status;
    @Schema(description = "납기완료일자 (발주완료 시)")
    private LocalDate dueDate;
    @Schema(description = "수량")
    private Long quantity;
    @Schema(description = "코멘트")
    private String comment;
}
