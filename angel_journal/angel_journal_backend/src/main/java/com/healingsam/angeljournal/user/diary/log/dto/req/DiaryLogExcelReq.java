package com.healingsam.angeljournal.user.diary.log.dto.req;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DiaryLogExcelReq {

    @Schema(description = "학교 oid")
    @NotNull
    private Integer schoolOid;

    @Schema(description = "출력 대상 학교 구분")
    private SchoolSubType schoolSub;

//    @Schema(description = "기간 기준", allowableValues = {"MONTH", "TERM", "YEAR"})
//    @NotNull
//    private Type type;
//
//    @Schema(description = "학년도")
//    @Pattern(regexp = RegexPatterns.YEAR)
//    private String year;
//
//    @Schema(description = "월")
//    @Min(1)
//    @Max(12)
//    private Integer month;
//
//    @Schema(description = "학기")
//    @Min(1)
//    @Max(2)
//    private Integer term;

    @Schema(description = "기간 시작 날짜")
    @NotBlank
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String startDate;

    @Schema(description = "기간 종료 날짜")
    @NotBlank
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    private String endDate;

    @Schema(description = "처치자 표시 여부")
    @NotNull
    private YN treaterYn;

    @Schema(description = "교직원 포함 여부")
    @NotNull
    private YN workerYn;

    @Schema(description = "인원 맞춤 출력 여부")
    @NotNull
    private YN customYn;

    @Schema(description = "입실시간 표시 여부")
    @NotNull
    private YN entryTimeYn;

    @Schema(description = "출력 인원")
    private Integer printCount;

    @Schema(description = "결재란 칸 수")
    @Min(0)
    @Max(3)
    @NotNull
    private Integer approvalCount;

    @Schema(description = "결재자 1")
    private String approvalFirst;

    @Schema(description = "결재자 2")
    private String approvalSecond;

    @Schema(description = "결재자 3")
    private String approvalThird;

//    public static enum Type {
//        MONTH, TERM, YEAR;
//    }
}
