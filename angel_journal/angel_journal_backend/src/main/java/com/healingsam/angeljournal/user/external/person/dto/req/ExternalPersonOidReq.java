package com.healingsam.angeljournal.user.external.person.dto.req;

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
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ExternalPersonOidReq {

    @Schema(description = "삭제할 외부인 oid 목록")
    @NotEmpty
    private List<Integer> externalPersonOid = new ArrayList<>();

    @Schema(description = "학교 oid (소속 검증)")
    @NotNull
    private Integer schoolOid;
}
