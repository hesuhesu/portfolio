package com.healingsam.angeljournal.user.worker.dto.req;

import com.healingsam.angeljournal.common.enums.GenderType;
import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class WorkerModifyReq {

    @Schema(description = "교직원 oid")
    private Integer workerOid;

    @Schema(description = "교원: T, 직원: E")
    private Type category;

    private String grade;
    private String className;
    private String department;
    private String name;
    private GenderType gender;
    private YN tocareYn;

    @Size(max = 1000, message = "건상상태 내용은 최대 1000자 까지 가능합니다.")
    private String healthMemo;

    @Size(max = 1000, message = "주의사항 내용은 최대 1000자 까지 가능합니다.")
    private String caution;

    public static enum Type {
        T, E;
    }
}
