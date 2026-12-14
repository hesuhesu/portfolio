package com.healingsam.angeljournal.user.member.dto.res;

import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import com.healingsam.angeljournal.user.school.enums.SchoolType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class MemberSchoolSaveRes {

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    @Schema(description = "학교 병설 포함 구분")
    private SchoolType schoolType;

    @Schema(description = "학교 병설 구분 목록")
    private List<SchoolSubType> schoolSubList;

    @Schema(description = "우편번호")
    private String zip;

    @Schema(description = "기본 주소")
    private String addr1;

    @Schema(description = "상세 주소")
    private String addr2;

    @Schema(description = "보건실 연락처")
    private String roomTel;

    @Schema(description = "관리자(정) 여부")
    private String adminYn;

    @Schema(description = "승인 여부")
    private String approvedYn;
}
