package com.hanahearing.orders.kginicis.dto.req;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class PgRequestInitReq {
    @Schema(description = "", example = "")
    @NotNull(message = "주문 PK는 null일 수 없습니다.")
    private Long ordersId;

    @Schema(description = "", example = "")
    @NotNull(message = "list는 null일 수 없습니다.")
    private List<String> goodnameList;

    @Schema(description = "", example = "")
    @NotEmpty(message = "가격은 빈 값일 수 없습니다.")
    private String price;

    @JsonIgnore
    public String getGoodname() {
        if (goodnameList == null || goodnameList.isEmpty()) {
            return "";
        }
        return String.join(",", goodnameList);
    }
}
