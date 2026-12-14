package com.healingsam.angeljournal.user.usage.status.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class PdfFileRes {

    @Schema(description = "파일 oid")
    private Integer oid;
}
