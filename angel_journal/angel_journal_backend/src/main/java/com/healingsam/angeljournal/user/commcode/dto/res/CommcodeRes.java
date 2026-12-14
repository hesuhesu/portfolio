package com.healingsam.angeljournal.user.commcode.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CommcodeRes {

    @Schema(description = "oid")
    private Integer oid;

    @Schema(description = "카테고리 코드")
    private String category;

    @Schema(description = "카테고리 이름")
    private String catName;

    @Schema(description = "코드값")
    private String code;

    @Schema(description = "실제값")
    private String codeValue;
}
