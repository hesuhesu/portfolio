package com.hanahearing.user.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

import java.util.List;

@Data
public class UpdateUserStatusReq {
    @Schema(description = "대상 유저 ID", example = "")
    @NotNull(message = "")
    private List<Integer> userIdList;

    @Schema(description = "본점1, 가맹점주2, 가맹점직원3", example = "1")
    @NotEmpty(message = "")
    @Pattern(regexp = "^(2|3)$", message = "role은 2 또는 3만 허용됩니다.")
    private String role;

    @Schema(description = "대기중P, 승인A, 거절됨R", example = "")
    @NotEmpty(message = "")
    @Pattern(regexp = "^(A|R)$", message = "status는 A(승인) 또는 R(거절됨)만 가능합니다.")
    private String status;
}
