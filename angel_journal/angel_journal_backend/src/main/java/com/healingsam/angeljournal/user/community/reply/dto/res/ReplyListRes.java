package com.healingsam.angeljournal.user.community.reply.dto.res;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.healingsam.angeljournal.user.file.dto.res.FileRes;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "댓글 목록 조회 응답")
public class ReplyListRes {

    @Schema(description = "댓글 OID", example = "1")
    private Integer oid;

    @Schema(description = "게시글 OID", example = "10")
    private Integer comId;

    @Schema(description = "부모 댓글 OID (NULL이면 원댓글)", example = "null")
    private Integer parentReplyOid;

    @Schema(description = "댓글 내용", example = "댓글 내용입니다.")
    private String reply;

    @Schema(description = "작성자 회원 ID", example = "user123")
    private String id;

    @Schema(description = "작성자 이름")
    private String name;

    @Schema(description = "슈퍼관리자, 관리자, 일반회원 (S,A,M)", example = "M")
    private String auth;

    @Schema(description = "비밀댓글 여부 (1: 비밀, 0: 공개)", example = "0")
    private Integer secretYn;

    @Schema(description = "첨부파일명", example = "file.pdf")
    private String fname;

    @Schema(description = "파일 크기", example = "1024000")
    private String fsize;

    @Schema(description = "다운로드 횟수", example = "5")
    private Integer down;

    @Schema(description = "등록 일시", example = "2025-11-11 10:00:00")
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시", example = "2025-11-11 15:00:00")
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime updateDt;

    @Schema(description = "등록자 OID", example = "1")
    private Integer registMemoid;

    @Schema(description = "수정자 OID", example = "1")
    private Integer updateMemoid;

    @Schema(description = "현재 사용자가 작성한 댓글 여부", example = "true")
    private Boolean isMine;

    @Schema(description = "현재 사용자가 볼 수 있는 댓글인지 여부 (비밀댓글 필터링)", example = "true")
    private Boolean canView;

    @Schema(description = "답글 목록 (대댓글)")
    private List<ReplyListRes> childReplies;

    @Schema(description = "첨부파일 목록")
    private List<FileInfo> files;

    /**
     * 첨부파일 정보
     */
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    @Schema(description = "첨부파일 정보")
    public static class FileInfo {
        @Schema(description = "파일 OID")
        private Integer oid;

        @Schema(description = "파일명 (UUID + 확장자)")
        private String fname;

        @Schema(description = "원본 파일명")
        private String originName;

        @Schema(description = "파일 크기 (바이트)")
        private String fsize;

        @Schema(description = "파일 데이터 (Base64 인코딩)")
        private String file;

        /**
         * FileRes를 FileInfo로 변환
         */
        public static FileInfo from(FileRes fileRes) {
            return FileInfo.builder()
                .oid(fileRes.getOid())
                .fname(fileRes.getName())
                .originName(fileRes.getOriginName())
                .fsize(String.valueOf(fileRes.getFileSize()))
                .file(fileRes.getFile())
                .build();
        }
    }
}
