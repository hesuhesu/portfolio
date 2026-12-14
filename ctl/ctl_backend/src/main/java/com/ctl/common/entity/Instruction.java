package com.ctl.common.entity;

import com.ctl.common.entity.global.BaseTimeAudit;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

/** 업체관리 요청사항(지시사항) — instruction 테이블 */
@Schema(description = "업체 요청사항(지시사항)")
@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class Instruction extends BaseTimeAudit {

    @Schema(description = "PK")
    private Long id;

    @Schema(description = "지시사항 ID")
    private String instructionId;

    @Schema(description = "제목")
    private String title;

    @Schema(description = "내용")
    private String content;

    @Schema(description = "작성자")
    private String author;

    @Schema(description = "업체 PK")
    private Long companyId;
}
