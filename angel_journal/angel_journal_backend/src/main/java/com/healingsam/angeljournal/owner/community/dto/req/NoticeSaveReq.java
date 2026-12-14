package com.healingsam.angeljournal.owner.community.dto.req;

import com.healingsam.angeljournal.common.utils.CommunityPopupMetaUtils;
import com.healingsam.angeljournal.user.domain.Community;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

/**
 * 공지사항 생성 요청 DTO (Owner 전용)
 * category는 자동으로 1(공지사항)로 설정됨
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "공지사항 생성 요청 (Owner 전용)")
public class NoticeSaveReq {

    @Schema(description = "게시글 제목", example = "중요 공지사항", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotBlank(message = "제목을 입력해주세요.")
    private String title;

    @Schema(description = "게시글 내용 (HTML 포함 가능)", example = "<p>공지사항 내용입니다.</p>", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotBlank(message = "내용을 입력해주세요.")
    private String content;

    @Schema(description = "동영상 URL (YouTube/Vimeo)", example = "https://www.youtube.com/watch?v=...")
    private String video;

    @Schema(description = "공개 여부 (1: 공개, 2: 비공개)", example = "1")
    @Builder.Default
    private String flag = "1";

    @Schema(description = "첨부파일 목록 (최대 5개)")
    private List<MultipartFile> files;

    @Schema(description = "팝업 노출 여부 (Y/N)", example = "N")
    @Builder.Default
    private String popupYn = "N";

    @Schema(description = "팝업 노출 시작일시 (yyyy-MM-ddTHH:mm)", example = "2026-03-27T09:00")
    private String popupStartAt;

    @Schema(description = "팝업 노출 종료일시 (yyyy-MM-ddTHH:mm)", example = "2026-03-27T18:00")
    private String popupEndAt;

    @Schema(description = "팝업 노출 우선순위 (오름차순)", example = "1")
    @Builder.Default
    private Integer popupPriority = 1;

    @Schema(description = "작성자 IP 주소 (자동 설정)", hidden = true)
    private String ipaddress;

    @Schema(description = "작성자 회원 ID (자동 설정)", hidden = true)
    private String id;

    @Schema(description = "작성자 이름 (자동 설정)", hidden = true)
    private String name;

    @Schema(description = "등록자 OID (자동 설정)", hidden = true)
    private Integer registMemoid;

    /**
     * NoticeSaveReq를 Community 엔티티로 변환
     * category는 항상 1(공지사항)로 설정
     */
    public Community toEntity() {
        return Community.builder()
                .category(1)  // 공지사항 고정
                .title(this.title)
                .content(this.content)
                .name(this.name)
                .id(this.id)
                .video(this.video)
                .flag(this.flag)
                .ipaddress(this.ipaddress)
                .registMemoid(this.registMemoid)
                .contentTemp(CommunityPopupMetaUtils.encode(
                    this.popupYn, this.popupStartAt, this.popupEndAt, this.popupPriority))
                .hit(0)
                .build();
    }
}
