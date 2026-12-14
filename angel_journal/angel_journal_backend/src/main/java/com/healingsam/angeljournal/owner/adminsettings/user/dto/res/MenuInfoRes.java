package com.healingsam.angeljournal.owner.adminsettings.user.dto.res;

import com.fasterxml.jackson.databind.DatabindException;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class MenuInfoRes {

    @Schema(description = "상위 메뉴명")
    private String upperMenu;

    @Schema(description = "하위 메뉴명")
    private String lowerMenu;
}
