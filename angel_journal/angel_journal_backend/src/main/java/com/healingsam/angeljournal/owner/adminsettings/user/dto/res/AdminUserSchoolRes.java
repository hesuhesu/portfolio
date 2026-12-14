package com.healingsam.angeljournal.owner.adminsettings.user.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "회원 소속 학교 정보")
public class AdminUserSchoolRes {

    @Schema(description = "학교 OID", example = "123")
    private Integer oid;

    @Schema(description = "학교명", example = "서울초등학교")
    private String schoolName;

    @Schema(description = "사업자번호", example = "123-45-67890")
    private String businessNum;

    @Schema(description = "지역 (시/도)", example = "서울")
    private String region01;

    @Schema(description = "(정) 여부)", example = "Y")
    private String adminYn;

    @Schema(description = "승인 여부", example = "Y")
    private String approvedYn;

    @Schema(description = "관리자 학교 승인 대기 여부", example = "Y")
    private String adminWaitingYn;

}
