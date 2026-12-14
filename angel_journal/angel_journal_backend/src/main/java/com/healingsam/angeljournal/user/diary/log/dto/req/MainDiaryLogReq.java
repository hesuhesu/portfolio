package com.healingsam.angeljournal.user.diary.log.dto.req;

import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import java.util.ArrayList;
import java.util.List;
import lombok.Builder;
import lombok.Data;
import org.apache.catalina.LifecycleState;

@Data
@Builder
public class MainDiaryLogReq {

    @Schema(description = "일지 OID", example = "123")
    @NotNull(message = "일지 정보(oid)가 누락되었습니다.")
    private Integer diaryOid;

    @Schema(description = "학교 구분(K, E, M, H)")
    private SchoolSubType schoolSub;

    @Schema(description = "정렬 조건 (asc / desc / null)", example = "desc")
    private String orderby;

    @Schema(description = "일지 기록 oid (단일 조회 시)")
    private Integer diaryLogOid;

    @Schema(hidden = true)
    @Builder.Default
    private Boolean hasWorker = false;

    @Schema(hidden = true)
    private List<Integer> diaryOidList = new ArrayList<>();
}
