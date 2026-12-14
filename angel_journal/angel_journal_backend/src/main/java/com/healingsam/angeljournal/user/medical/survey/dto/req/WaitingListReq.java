package com.healingsam.angeljournal.user.medical.survey.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.util.ArrayList;
import java.util.List;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class WaitingListReq {

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    private String schoolSub;

    @Pattern(regexp = RegexPatterns.YYYY_MM_DD, message = "날짜 형식은 yyyy-MM-dd 이어야 합니다.")
    private String date;

    @Schema(description = "진료 상태값 목록 (콤마 구분 문자열)", example = "0,1")
    @NotNull(message = "진료 상태 정보가 누락되었습니다.")
    private String state;

    @Schema(hidden = true)
    private List<Integer> stateList = new ArrayList<>();
}
