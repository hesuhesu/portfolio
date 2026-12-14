package com.healingsam.angeljournal.user.member.dto.res;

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
public class MemberSchoolRes {

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "우편번호")
    @NotBlank(message = "우편번호를 입력해주세요.")
    private String zip;

    @Schema(description = "기본 주소")
    @NotBlank(message = "기본주소를 입력해주세요.")
    private String addr1;

    @Schema(description = "상세 주소")
//    @NotBlank(message = "상세 주소를 입력해주세요.")
    private String addr2;

    @Schema(description = "보건실 연락처(하이픈 포함)")
    private String roomTel;

    @Schema(description = "학교 소속 구분 목록", example = "['K', 'E']")
    private List<String> schoolSubList;

}
