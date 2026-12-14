package com.healingsam.angeljournal.user.worker.dto.req;

import com.healingsam.angeljournal.common.enums.GenderType;
import com.healingsam.angeljournal.common.utils.RegexPatterns;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.user.domain.Worker;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WorkerSaveReq {

    private Integer schoolOid;

    @Schema(description = "교원/직원 구분 (T: 교원, E: 직원)")
    @NotBlank
    private String category;

    @Schema(description = "교직원 번호")
//    @NotBlank
    private String idfyNo;

    @Schema(description = "이름")
    @NotBlank(message = "이름을 입력해주세요.")
    private String name;

    @Schema(description = "성별(F: 여, M: 남)")
    @NotNull
    private GenderType gender;

    @Schema(description = "요보호 여부")
    @NotNull(message = "요보호 여부를 확인해주세요.")
    private boolean tocareYn;

    @Schema(description = "연도")
    @Pattern(regexp = RegexPatterns.YEAR)
    @NotNull
    private String year;

    @Schema(description = "주의 사항")
    @Size(max = 1000, message = "주의사항 내용은 최대 1000자 까지 가능합니다.")
    private String caution;

    @Schema(description = "건강 상태")
    @Size(max = 1000, message = "건강상태 내용은 최대 1000자 까지 가능합니다.")
    private String healthMemo;

    @Schema(description = "학년")
    private String grade;

    @Schema(description = "반")
    private String className;

    @Schema(description = "부서(학년반)")
    private String department;

    @Schema(description = "0: 담임, 1: 기타")
    @Min(0)
    @Max(1)
    @NotNull
    private Integer type;

    public Worker toEntity() {
        Worker entity = new Worker();
        entity.setSchoolOid(this.schoolOid);
        entity.setCategory(this.category);
        entity.setIdfyNo(this.idfyNo);
        entity.setName(this.name);
        entity.setGender(this.gender.name());
        entity.setTocareYn(this.tocareYn ? "Y" : "N");
        entity.setYear(this.year);
        entity.setCaution(this.caution);
        entity.setHealthMemo(this.healthMemo);
        entity.setType(this.type);
        entity.setDepartment(this.department);
        return entity;
    }
}
