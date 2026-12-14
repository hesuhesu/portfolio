package com.healingsam.angeljournal.user.community.reply.dto.req;

import com.healingsam.angeljournal.user.domain.Reply;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.web.multipart.MultipartFile;
import java.util.ArrayList;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "댓글 생성 요청")
public class ReplySaveReq {

    @Schema(description = "게시글 OID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "게시글 OID를 입력해주세요.")
    private Integer comId;

    @Schema(description = "부모 댓글 OID (답글인 경우)", example = "10")
    private Integer parentReplyOid;

    @Schema(description = "댓글 내용", example = "댓글 내용입니다.", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotBlank(message = "댓글 내용을 입력해주세요.")
    private String reply;

    @Schema(description = "비밀댓글 여부 (1: 비밀, 0: 공개)", example = "0")
    @Builder.Default
    private Integer secretYn = 0;

    @Schema(description = "첨부파일 목록 (다중 파일 지원)")
    @Builder.Default
    private List<MultipartFile> files = new ArrayList<>();

    @Schema(description = "작성자 IP 주소 (자동 설정)", hidden = true)
    private String ipaddress;

    @Schema(description = "작성자 회원 ID (자동 설정)", hidden = true)
    private String id;

    @Schema(description = "작성자 권한 (자동 설정)", hidden = true)
    private String auth;

    @Schema(description = "등록자 OID (자동 설정)", hidden = true)
    private Integer registMemoid;

    /**
     * ReplySaveReq -> Reply 엔티티 변환
     */
    public Reply toEntity() {
        return Reply.builder()
                .comId(this.comId)
                .parentReplyOid(this.parentReplyOid)
                .reply(this.reply)
                .id(this.id)
                .auth(this.auth)
                .secretYn(this.secretYn)
                .ipaddress(this.ipaddress)
                .registMemoid(this.registMemoid)
                .down(0)
                .build();
    }
}
