package com.healingsam.angeljournal.user.member.dto.req;

import com.healingsam.angeljournal.user.domain.MemberSchool;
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
public class MemberSchoolModifyReq {

    @Schema(hidden = true)
    private Integer oid;

    @Schema(description = "삭제 될 학교 oid(null이 아닐 시에만 삭제)")
    private Integer beforeSchoolOid;

    @Schema(hidden = true)
    private Integer memberOid;

    @Schema(description = "학교 oid")
    @NotNull(message = "학교를 선택해주세요.")
    private Integer schoolOid;

    @Schema(description = "학교 병설 포함 구분")
    @NotNull(message = "학교급 정보가 누락되었습니다.")
    private SchoolType schoolType;

    @Schema(description = "학교 병설 구분 목록(병설이 아니면 empty or null)")
    private List<SchoolSubType> schoolSubList;

    @Schema(description = "우편번호")
    @NotBlank(message = "우편번호를 입력해주세요.")
    private String zip;

    @Schema(description = "기본 주소")
    @NotBlank(message = "기본주소를 입력해주세요.")
    private String addr1;

    @Schema(description = "상세 주소")
//    @NotBlank(message = "상세주소를 입력해주세요.")
    private String addr2;

    @Schema(description = "보건실 연락처")
    private String roomTel;

    public MemberSchool toEntity() {
        return MemberSchool.builder()
            .memberOid(memberOid)
            .schoolOid(schoolOid)
            .schoolSub(String.join(",", schoolSubList.stream().map(Enum::name).toList()))
            .zip(zip)
            .addr1(addr1)
            .addr2(addr2)
            .roomTel(roomTel)
            .build();
    }
}
