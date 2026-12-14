package com.healingsam.angeljournal.user.diary.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.diary.enums.BannerType;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class BannerContentModifyReq {

    @Schema(description = "배너 종류(A: 1번 배너, B: 2번 배너, ANAME : 1번제목, BNAME: 2번제목)")
    @NotNull(message = "배너 종류 정보가 누락되었습니다.")
    private BannerType type;

    @Schema(description = "새로운 내용")
//    @NotBlank(message = "새로 변경할 배너 내용을 입력해주세요.")
    private String content;

    @Schema(description = "학교 구분(K, E, M, H)")
    @NotNull(message = "학교 구분 정보가 누락되었습니다.")
    private SchoolSubType schoolSub;

    @Schema(description = "조회 날짜 (yyyy-MM-dd)")
    @NotBlank(message = "조회 날짜가 누락되었습니다.")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD, message = "날짜 형식(yyyy-MM-dd)이 잘못되었습니다.")
    private String date;

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(hidden = true)
    private int diaryOid;
}
