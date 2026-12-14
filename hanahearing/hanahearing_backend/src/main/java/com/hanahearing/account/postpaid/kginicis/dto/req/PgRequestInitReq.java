package com.hanahearing.account.postpaid.kginicis.dto.req;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.List;

@Data
public class PgRequestInitReq {
    @Schema(description = "후입금 PK List", example = "")
    @NotNull(message = "후입금 PK는 null일 수 없습니다.")
    private List<Long> postPaidIdList;

    @Schema(description = "", example = "")
    @NotNull(message = "list는 null일 수 없습니다.")
    private List<String> goodnameList;

    @Schema(description = "총 결제 금액", example = "200000")
    @NotNull(message = "결제 금액은 null일 수 없습니다.")
    private String price;

    @JsonIgnore
    public String getGoodname() {
        if (goodnameList == null || goodnameList.isEmpty()) {
            return "";
        }
        return String.join(",", goodnameList);
    }
}
