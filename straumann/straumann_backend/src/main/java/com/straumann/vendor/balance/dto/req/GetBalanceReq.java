package com.straumann.vendor.balance.dto.req;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetBalanceReq {
    @Schema(description = "거래처 코드")
    private String code;
    @Schema(description = "페이지 사이즈")
    private int size;
    @Schema(description = "페이지 오프셋")
    private int page;

    @JsonIgnore
    public int getOffset() {
        return (page - 1) * size;
    }
}
