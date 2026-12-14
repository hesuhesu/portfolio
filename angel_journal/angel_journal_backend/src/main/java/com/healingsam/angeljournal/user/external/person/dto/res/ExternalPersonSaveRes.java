package com.healingsam.angeljournal.user.external.person.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExternalPersonSaveRes {

    @Schema(description = "oid")
    private Integer oid;

    @Schema(description = "이름")
    private String name;
}
