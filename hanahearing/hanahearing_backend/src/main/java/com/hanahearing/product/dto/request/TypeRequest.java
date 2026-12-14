package com.hanahearing.product.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "보청기 타입 등록/수정 request")
public class TypeRequest {

    @Schema(description = "제조사 ID(상위 분류)")
    @NotNull(message = "제조사 ID는 필수입니다.")
    @Positive(message = "제조사 ID는 0보다 커야 합니다.")
    private Integer manufacturerId;
    @Schema(description = "타입값(분류명)")
    @NotNull(message = "타입값은 필수입니다.")
    private String typeValue;
    @Schema(description = "분류 코드(상품 분류 화면에서 입력)")
    private String categoryCode;

}
