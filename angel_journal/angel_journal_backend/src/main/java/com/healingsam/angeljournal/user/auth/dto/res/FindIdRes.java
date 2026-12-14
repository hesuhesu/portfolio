package com.healingsam.angeljournal.user.auth.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class FindIdRes {

    @Schema(description = "사용자 id")
    private String id;
}
