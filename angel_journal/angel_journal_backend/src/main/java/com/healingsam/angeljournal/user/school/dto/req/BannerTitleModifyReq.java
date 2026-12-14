package com.healingsam.angeljournal.user.school.dto.req;

import com.healingsam.angeljournal.user.diary.enums.BannerType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class BannerTitleModifyReq {

    @Schema(description = "배너 종류(A: 1번 배너, B: 2번 배너)")
    @NotNull(message = "배너 종류 정보가 누락되었습니다.")
    private BannerType type;

    @Schema(description = "새로운 제목")
//    @NotBlank(message = "새로 변경할 제목 이름을 입력해주세요.")
    private String title;

    @Schema(hidden = true)
    private int schoolOid;
}
