package com.healingsam.angeljournal.owner.adminsettings.user.dto.req;

import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
@AllArgsConstructor
@NotNull
public class AdminUserSchoolAddReq {

    @Schema(description = "추가할 학교 oid")
    @NotNull(message = "추가할 학교를 선택해주세요.")
    private Integer schoolOid;

    @Schema(description = "유저 oid")
    @NotNull(message = "학교를 추가할 유저를 선택해주세요.")
    private Integer memberOid;

    @Schema(description = "학교 구분 목록")
    @NotEmpty(message = "학교 구분을 선택해주세요.")
    @Builder.Default
    private List<SchoolSubType> schoolSubList = new ArrayList<>();
}
