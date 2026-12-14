package com.healingsam.angeljournal.user.student.dto.req;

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
public class StudentModifyReq {

    @Schema(description = "학생 oid")
    private Integer studentOid;

    @Schema(name = "학생개인번호")
    private String stdidfyNo;

    private String grade;
    private String className;
    private String stdNo;
    private String name;
    private GenderType gender;
    private YN tocareYn;
    private YN specialYn;

    @Size(max = 1000, message = "건강상태 내용은 최대 1000자 까지 가능합니다.")
    private String healthMemo;

    @Size(max = 1000, message = "주의사항 내용은 최대 1000자 까지 가능합니다.")
    private String caution;
}
