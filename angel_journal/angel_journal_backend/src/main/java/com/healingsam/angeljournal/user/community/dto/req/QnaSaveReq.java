package com.healingsam.angeljournal.user.community.dto.req;

import com.healingsam.angeljournal.user.domain.Community;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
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
@Schema(description = "Q&A 게시글 생성 요청")
public class QnaSaveReq {

    @Schema(description = "게시글 제목", example = "Q&A 제목", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotBlank(message = "제목을 입력해주세요.")
    private String title;

    @Schema(description = "게시글 내용 (HTML 포함 가능)", example = "<p>Q&A 내용입니다.</p>", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotBlank(message = "내용을 입력해주세요.")
    private String content;

    @Schema(description = "동영상 URL (YouTube/Vimeo)", example = "https://www.youtube.com/watch?v=...")
    private String video;

    @Schema(description = "공개 여부 (1: 공개, 2: 비공개)", example = "1")
    @Builder.Default
    private String flag = "1";

    @Schema(description = "사용방법 (FEATURE_REQUEST: 기능요청, ETC: 기타)", example = "FEATURE_REQUEST", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotBlank(message = "사용방법을 선택해주세요.")
    private String method;

    @Schema(description = "첨부파일 목록 (최대 5개)")
    private List<MultipartFile> files;

    @Schema(description = "작성자 IP 주소 (자동 설정)", hidden = true)
    private String ipaddress;

    @Schema(description = "작성자 회원 ID (자동 설정)", hidden = true)
    private String id;

    @Schema(description = "작성자 이름 (자동 설정)", hidden = true)
    private String name;

    @Schema(description = "등록자 OID (자동 설정)", hidden = true)
    private Integer registMemoid;

    /**
     * QnaSaveReq를 Community 엔티티로 변환 (category = 2로 자동 설정)
     */
    public Community toEntity() {
        return Community.builder()
                .category(2)  // QNA = 2
                .title(this.title)
                .content(this.content)
                .name(this.name)
                .id(this.id)
                .video(this.video)
                .flag(this.flag)
                .method(this.method)
                .ipaddress(this.ipaddress)
                .registMemoid(this.registMemoid)
                .hit(0)
                .build();
    }
}
