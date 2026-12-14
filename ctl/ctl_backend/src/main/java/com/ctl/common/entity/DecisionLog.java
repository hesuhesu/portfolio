package com.ctl.common.entity;

import com.ctl.common.entity.global.BaseTimeAudit;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Schema(description = "판단 로그")
@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class DecisionLog extends BaseTimeAudit {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "판단로그 ID")
    private String logId;

    @Schema(description = "관련 INV")
    private String inv;

    @Schema(description = "B/L No")
    private String blNo;

    @Schema(description = "내용")
    private String content;

    @Schema(description = "작성자")
    private String author;

    @Schema(description = "업체 PK")
    private Long companyId;
}
