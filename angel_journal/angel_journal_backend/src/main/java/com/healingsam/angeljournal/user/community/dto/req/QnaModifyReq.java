package com.healingsam.angeljournal.user.community.dto.req;

import com.healingsam.angeljournal.user.domain.Community;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Q&A 게시글 수정 요청")
public class QnaModifyReq {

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

    @Schema(description = "사용방법 (FEATURE_REQUEST: 기능요청, ETC: 기타, REJECT: 반려)", example = "FEATURE_REQUEST")
    private String method;

    @Schema(description = "추가할 파일 목록 (최대 5개)")
    private List<MultipartFile> files;

    @Schema(description = "삭제할 파일 인덱스 목록 (1~5, deleteFileOids 없을 때)")
    private List<Integer> deleteFileIndexes;

    @Schema(description = "삭제할 community_file OID (있으면 인덱스보다 우선)")
    private List<Integer> deleteFileOids;

    @Schema(description = "수정자 IP 주소 (자동 설정)", hidden = true)
    private String ipaddress;

    @Schema(description = "수정자 OID (자동 설정)", hidden = true)
    private Integer updateMemoid;

    /**
     * QnaModifyReq를 Community 엔티티로 변환 (수정용)
     */
    public Community toEntity() {
        return Community.builder()
                .oid(this.oid)
                .title(this.title)
                .content(this.content)
                .video(this.video)
                .flag(this.flag)
                .method(this.method)
                .updateMemoid(this.updateMemoid)
                .build();
    }
}
