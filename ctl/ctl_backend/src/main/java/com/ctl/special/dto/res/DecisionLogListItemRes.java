package com.ctl.special.dto.res;

import com.ctl.company.dto.res.TemplateCompanyRes;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DecisionLogListItemRes {

    @Schema(description = "판단로그 PK")
    private Long id;

    @Schema(description = "판단로그 ID")
    private String logId;

    @Schema(description = "관련 INV")
    private String inv;

    @Schema(description = "내용")
    private String content;

    @Schema(description = "작성자")
    private String author;

    @Schema(description = "작성일시")
    private LocalDateTime createdAt;

    @Schema(description = "소속 업체")
    private TemplateCompanyRes company;
}
