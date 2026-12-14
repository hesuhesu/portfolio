package com.hanahearing.account.postpaid.dto.request;

import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public class PostpaidPgInitRequest {

    @Schema(description = "", example = "")
    @NotNull(message = "수리 PK는 null일 수 없습니다.")
    private Long fixId;

    @Schema(description = "", example = "")
    @NotNull(message = "list는 null일 수 없습니다.")
    private List<String> repairList;

    @Schema(description = "", example = "")
    @NotEmpty(message = "가격은 빈 값일 수 없습니다.")
    private String price;

    @JsonIgnore
    public String getRepairList() {
        if (repairList == null || repairList.isEmpty()) {
            return "";
        }
        return String.join(",", repairList);
    }

}
