package com.healingsam.angeljournal.user.student.dto.req;

import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import com.healingsam.angeljournal.user.student.enums.StudentExcelType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentExcelReq {

    @NotNull
    private Integer schoolOid;

    @NotNull
    private SchoolSubType schoolSub;

    @Schema(description = "일반학생 학년별(BASE_GRADE), 일반학생 전체(BASE_ALL),요보호 등록(CARE), 특수반 등록(SPECIAL) 종류")
    @NotNull
    private StudentExcelType type;

    @Schema(description = "학년도")
    @Pattern(regexp = RegexPatterns.YEAR)
    @NotBlank
    private String year;

    @Schema(hidden = true)
    private MultipartFile file;

    @Schema(hidden = true)
    private List<MultipartFile> fileList;

    @Schema(hidden = true)
    private List<String> gradeList;
}
