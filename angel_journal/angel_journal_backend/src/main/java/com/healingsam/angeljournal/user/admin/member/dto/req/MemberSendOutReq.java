package com.healingsam.angeljournal.user.admin.member.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MemberSendOutReq {

    @Schema(description = "내보낼 유저 oid 목록")
    @NotEmpty(message = "내보낼 유저를 선택해주세요.")
    @Builder.Default
    private List<Integer> memberOidList = new ArrayList<>();

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

}
