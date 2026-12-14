package com.ctl.company.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 템플릿 상세 응답에 포함되는 업체 요약 정보 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TemplateCompanyRes {

    @Schema(description = "업체 PK")
    private Long id;

    @Schema(description = "업체명")
    private String name;

    @Schema(description = "업체코드")
    private String code;
}
