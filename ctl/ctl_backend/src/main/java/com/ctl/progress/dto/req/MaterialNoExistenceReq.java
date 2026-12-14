package com.ctl.progress.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class MaterialNoExistenceReq {

    @Schema(description = "업체 PK (파트마스터 조회용)")
    @NotNull
    private Long companyId;

    @Schema(description = "조회할 INV OCR materialNo 목록")
    @NotEmpty
    private List<String> materialNos;
}
