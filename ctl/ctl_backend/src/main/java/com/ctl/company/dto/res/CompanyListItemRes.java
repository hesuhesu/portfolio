package com.ctl.company.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class CompanyListItemRes {

    @Schema(description = "업체 PK")
    private Long id;

    @Schema(description = "업체명")
    private String name;

    @Schema(description = "업체코드")
    private String code;

    @Schema(description = "사업자번호")
    private String businessNumber;

    @Schema(description = "담당자")
    private String manager;

    @Schema(description = "연락처")
    private String phone;

    @Schema(description = "이메일")
    private String email;

    @Schema(description = "등록 일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;

    @Schema(description = "등록자")
    private CompanyMemberRes createdBy;

    @Schema(description = "수정자")
    private CompanyMemberRes updatedBy;
}
