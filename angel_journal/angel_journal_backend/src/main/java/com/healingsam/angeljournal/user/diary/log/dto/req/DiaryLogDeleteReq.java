package com.healingsam.angeljournal.user.diary.log.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.ArrayList;
import java.util.List;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DiaryLogDeleteReq {

    @Schema(description = "삭제할 일지 기록(diary_log) oid 목록")
    @NotEmpty(message = "삭제할 일지를 선택해주세요.")
    @NotNull(message = "삭제할 일지를 선택해주세요.")
    public List<Integer> list = new ArrayList<>();
}
