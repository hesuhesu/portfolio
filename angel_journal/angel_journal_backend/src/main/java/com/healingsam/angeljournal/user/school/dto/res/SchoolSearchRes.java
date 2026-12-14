package com.healingsam.angeljournal.user.school.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SchoolSearchRes {

    @Schema(description = "학교 oid")
    private Integer oid;

    @Schema(description = "학교 이름")
    private String schoolName;

    @Schema(description = "학교 종류(A: 병설, K: 유치원, E: 초등학교, M: 중학교, H: 고등학교")
    private String type;

    @Schema(description = "병설 종류(A,J,E,M,H 중 리스트")
    private List<String> schoolSub;

    @Schema(description = "사업자번호")
    private String businessNum;

    @Schema(description = "우편번호")
    private String zip;

    @Schema(description = "기본 주소")
    private String addr1;

    @Schema(description = "상세 주소")
    private String addr2;
}
