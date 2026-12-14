package com.healingsam.angeljournal.user.student.dto.req;

import com.healingsam.angeljournal.common.enums.GenderType;
import com.healingsam.angeljournal.common.enums.UpsertType;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.domain.Student;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import com.healingsam.angeljournal.user.student.enums.StudentExcelType;
import com.healingsam.angeljournal.user.student.enums.StudentMode;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentSaveReqWrapper {

    @Schema(description = "생성/수정 여부 (INESRT: 생성, UPDATE: 수정)")
    @NotNull(message = "등록 요청 정보가 올바르지 않습니다.")
    private UpsertType type;

    @Schema(description = "수정요청의 경우, 요보호/특수반 구분")
    private StudentMode mode;

    @Valid
    @NotEmpty(message = "등록할 학생을 추가해주세요.")
    private List<@Valid StudentSaveReq> list = new ArrayList<>();
}
