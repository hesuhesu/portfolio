package com.healingsam.angeljournal.user.community.dto.res;

import com.healingsam.angeljournal.user.domain.Community;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
@Schema(description = "커뮤니티 게시글 정보")
public class CommunityPostRes {

    @Schema(description = "게시글 oid (pk)")
    private Integer oid;

    @Schema(description = "게시글 제목")
    private String title;

    @Schema(description = "작성 일시")
    private LocalDateTime registDt;

    /**
     * Community 엔티티를 CommunityPostRes로 변환
     */
    public static CommunityPostRes from(Community community) {
        return CommunityPostRes.builder()
                .oid(community.getOid())
                .title(community.getTitle())
                .registDt(community.getRegistDt())
                .build();
    }
}
