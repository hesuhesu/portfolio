package com.healingsam.angeljournal.user.student.dto.req;

import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class StudentTransferReq {

    @Schema(description = "학생 oid")
    @NotNull(message = "학생 정보(oid)가 누락되었습니다.")
    private Integer studentOid;

    @Schema(description = "전출 여부 (N: 전출X, Y: 전출. 입력되는 값 그대로 학생 정보를 업데이트 함)")
    @NotNull(message = "전출 여부를 체크해주세요.")
    private YN transferedYn;
}
