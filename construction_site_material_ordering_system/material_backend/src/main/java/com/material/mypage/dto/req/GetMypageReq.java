package com.material.mypage.dto.req;

import com.material.common.PaginationReq;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GetMypageReq extends PaginationReq {

    @Schema(description = "고객 id")
    @NotNull(message = "고객 ID는 필수입니다.")
    private String uid;
}
