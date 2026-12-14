package com.healingsam.angeljournal.user.community.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "커뮤니티 게시글 다중 삭제 요청")
public class CommunityDeleteReq {

    @Schema(description = "삭제할 게시글 OID 목록", example = "[1, 2, 3]", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotEmpty(message = "삭제할 게시글을 선택해주세요.")
    private List<Integer> oids;
}
