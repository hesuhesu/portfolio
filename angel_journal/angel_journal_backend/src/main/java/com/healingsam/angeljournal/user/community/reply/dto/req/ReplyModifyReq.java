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
@Schema(description = "댓글 수정 요청")
public class ReplyModifyReq {

    @Schema(description = "댓글 OID", example = "1", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotNull(message = "댓글 OID를 입력해주세요.")
    private Integer oid;

    @Schema(description = "댓글 내용", example = "수정된 댓글 내용입니다.", requiredMode = Schema.RequiredMode.REQUIRED)
    @NotBlank(message = "댓글 내용을 입력해주세요.")
    private String reply;

    @Schema(description = "비밀댓글 여부 (1: 비밀, 0: 공개)", example = "0")
    private Integer secretYn;

    @Schema(description = "새로운 첨부파일 목록 (기존 파일에 추가)")
    @Builder.Default
    private List<MultipartFile> files = new ArrayList<>();

    @Schema(description = "삭제할 파일 OID 목록")
    @Builder.Default
    private List<Integer> deleteFileOids = new ArrayList<>();

    @Schema(description = "수정자 IP 주소 (자동 설정)", hidden = true)
    private String ipaddress;

    @Schema(description = "수정자 OID (자동 설정)", hidden = true)
    private Integer updateMemoid;

    /**
     * ReplyModifyReq -> Reply 엔티티 변환
     * @param existing 기존 Reply 엔티티 (기본값 유지용)
     */
    public Reply toEntity(Reply existing) {
        return Reply.builder()
                .oid(this.oid)
                .reply(this.reply)
                .secretYn(this.secretYn != null ? this.secretYn : existing.getSecretYn())
                .updateMemoid(this.updateMemoid)
                .build();
    }
}
