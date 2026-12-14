package com.healingsam.angeljournal.user.school.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SchoolAffiliatedWorkerRes {

    @Schema(description = "고유 OID")
    private Integer oid;

    @Schema(description = "카테고리 (교원: T, 직원: E)")
    private String category;

    @Schema(description = "학교 OID")
    private Integer schoolOid;

    @Schema(description = "사번")
    private String idfyNo;

    @Schema(description = "이름")
    private String name;

    @Schema(description = "성별 (M/F)")
    private String gender;

    @Schema(description = "요보호 여부 (Y/N)")
    private String tocareYn;

    @Schema(description = "건강 상태")
    private String healthMemo;

    @Schema(description = "전학 여부 (Y/N)")
    private String transferedYn;
}
