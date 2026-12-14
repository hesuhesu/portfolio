package com.healingsam.angeljournal.user.student.dto.res;

import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RemoveCheckRes {

    @Schema(description = "모두 삭제 가능 여부")
    private YN isPossible;

    @Schema(description = "일지 기록 존재 학생 안내 메시지(모달) - isPossible 이 Y 이면, 무의미")
    private String message;

    @Schema(description = "삭제 불가능한 학생 oid 목록")
    private List<Integer> oid;
}
