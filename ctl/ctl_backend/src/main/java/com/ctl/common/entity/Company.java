package com.ctl.common.entity;

import com.ctl.common.entity.global.BaseTimeAudit;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Schema(description = "업체")
@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class Company extends BaseTimeAudit {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "업체명")
    private String name;

    @Schema(description = "업체코드")
    private String code;

    @Schema(description = "담당자")
    private String manager;

    @Schema(description = "연락처")
    private String phone;

    @Schema(description = "이메일")
    private String email;

    @Schema(description = "사업자번호")
    private String businessNumber;
}
