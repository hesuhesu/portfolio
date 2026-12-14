package com.healingsam.angeljournal.user.commcode.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.Data;

@Data
public class SolutionReq {

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "증상 이름 목록", example = "'두통,치통,자상'")
    @NotBlank
    private String symptomNameList;

    @Schema(description = "증상계통 commcode oid 목록(콤마 구분 문자열)", example = "'16,17,18'")
    @NotBlank
    private String symptomCommcodeOidList;

    @Schema(description = "상세증상 base oid 목록(콤마 구분 문자열)", example = "'101,102'")
    private String symptomBaseOidList;

    @Schema(description = "상세증상 이름 목록(콤마 구분 문자열)", example = "'두통,치통'")
    private String symptomBaseNameList;

    @Schema(hidden = true)
    private List<String> nameList;

    @Schema(hidden = true)
    private List<String> commcodeOidList;

    @Schema(hidden = true)
    private List<String> symptomBaseOidParsedList;

    @Schema(hidden = true)
    private List<String> symptomBaseNameParsedList;

    @Schema(hidden = true)
    private String symptomBaseNameJson;
}