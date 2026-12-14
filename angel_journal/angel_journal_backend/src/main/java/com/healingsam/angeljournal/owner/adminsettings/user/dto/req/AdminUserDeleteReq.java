package com.healingsam.angeljournal.owner.adminsettings.user.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "회원 다중 삭제 요청")
public class AdminUserDeleteReq {

    @Schema(description = "삭제할 회원 OID 목록", example = "[123, 456, 789]")
    @NotEmpty(message = "삭제할 회원을 선택해주세요")
    private List<Integer> memberOids;

}
