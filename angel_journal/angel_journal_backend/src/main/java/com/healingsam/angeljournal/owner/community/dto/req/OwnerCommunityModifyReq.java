package com.healingsam.angeljournal.owner.community.dto.req;

import com.healingsam.angeljournal.user.domain.Community;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

/**
 * 모든 게시글 수정 요청 DTO (Owner 전용)
 * Owner가 모든 게시글(공지사항, QnA)을 수정할 수 있음
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "모든 게시글 수정 요청 (Owner 전용)")
public class OwnerCommunityModifyReq {

    @Schema(description = "게시글 OID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "게시글 OID를 입력해주세요.")
    private Integer oid;

    @Schema(description = "게시글 제목", example = "수정된 제목")
    private String title;

    @Schema(description = "게시글 내용 (HTML 포함 가능)", example = "<p>수정된 내용입니다.</p>")
    private String content;

    @Schema(description = "동영상 URL (YouTube/Vimeo)", example = "https://www.youtube.com/watch?v=...")
    private String video;

    @Schema(description = "공개 여부 (1: 공개, 2: 비공개)", example = "1")
    private String flag;

    @Schema(description = "추가할 파일 목록 (최대 5개)")
    private List<MultipartFile> files;

    @Schema(description = "삭제할 파일 인덱스 목록 (1~5)", example = "[1, 3]")
    private List<Integer> deleteFileIndexes;

    @Schema(description = "수정자 IP 주소 (자동 설정)", hidden = true)
    private String ipaddress;

    @Schema(description = "수정자 OID (자동 설정)", hidden = true)
    private Integer updateMemoid;

    /**
     * OwnerCommunityModifyReq를 Community 엔티티로 변환
     */
    public Community toEntity() {
        return Community.builder()
                .oid(this.oid)
                .title(this.title)
                .content(this.content)
                .video(this.video)
                .flag(this.flag)
                .updateMemoid(this.updateMemoid)
                .build();
    }
}
