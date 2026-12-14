package com.healingsam.angeljournal.user.diary.log.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.diary.log.enums.MoveType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DiaryLogCopyReq {

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "일지 oid")
    @NotNull(message = "일지 정보(oid)가 누락되었습니다.")
    private Integer diaryOid;

    @Schema(description = "유저 oid")
    @NotNull(message = "유저 정보(oid)가 누락되었습니다.")
    private Integer memberOid;

    @Schema(description = "복사/이동 (C: 복사, M: 이동)", allowableValues = {"C", "M"})
    @NotNull(message = "복사/이동 중에서 선택해주세요.")
    private MoveType type;

    @Schema(description = "복사/이동 될 일자")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    @NotBlank(message = "대상 일자를 선택해주세요.")
    private String startDate;

    @Schema(description = "복사/이동 도착 일자")
    @Pattern(regexp = RegexPatterns.YYYY_MM_DD)
    @NotBlank(message = "도착 일자를 선택해주세요.")
    private String endDate;

    @Schema(description = "복사할 diary_log oid 목록(null이거나 비어있으면, 전체 복사/이동)")
    private List<Integer> diaryLogOidList;
}
