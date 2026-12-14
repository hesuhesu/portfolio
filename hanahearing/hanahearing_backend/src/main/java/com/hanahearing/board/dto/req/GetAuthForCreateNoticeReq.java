package com.hanahearing.board.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GetAuthForCreateNoticeReq {
    @Schema(description = "가맹점 ID")
    @NotNull
    private Integer franchiseId;
}
