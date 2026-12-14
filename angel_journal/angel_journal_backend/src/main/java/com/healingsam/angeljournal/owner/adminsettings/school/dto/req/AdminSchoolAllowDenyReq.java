package com.healingsam.angeljournal.owner.adminsettings.school.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AdminSchoolAllowDenyReq {

    @Schema(description = "승인 대기 정보 oid 목록")
    @NotNull(message = "반려할 목록을 선택해주세요")
    @NotEmpty(message = "반려할 목록을 선택해주세요")
    @Builder.Default
    private List<@Valid Integer> oid = new ArrayList<>();

}
