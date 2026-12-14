package com.healingsam.angeljournal.user.external.person.dto.req;

import com.healingsam.angeljournal.user.external.person.enums.ExternalType;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import com.healingsam.angeljournal.user.student.enums.StudentTarget;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ExternalPersonReq {

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema
    @NotNull(message = "학교 구분 정보(oid)가 누락되었습니다.")
    private SchoolSubType schoolSub;

    @Schema(description = "조회할 타입(ES: 외부학생, EP: 기타외부인, null 이면 전체 조회)")
    private ExternalType type;

    @Schema(description = "학년도")
    private String year;

    @Schema(description = "요보호/특수반/건강/주의 필터 (학생 목록과 동일)")
    private StudentTarget target;

    @Schema(description = "이름 검색")
    private String name;

    @Schema(description = "건강/주의 키워드")
    private String state;
}
