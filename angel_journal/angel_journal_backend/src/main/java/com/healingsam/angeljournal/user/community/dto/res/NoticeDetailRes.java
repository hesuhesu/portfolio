package com.healingsam.angeljournal.user.community.dto.res;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.healingsam.angeljournal.user.community.reply.dto.res.ReplyListRes;
import com.healingsam.angeljournal.user.file.dto.res.FileRes;
import com.healingsam.angeljournal.user.member.dto.res.AuthorInfo;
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
@Schema(description = "공지사항 게시글 상세 조회 응답")
public class NoticeDetailRes {

    @Schema(description = "게시글 OID", example = "1")
    private Integer oid;

    @Schema(description = "제목", example = "공지사항 제목")
    private String title;

    @Schema(description = "내용 (HTML 포함)", example = "<p>공지사항 내용입니다.</p>")
    private String content;

    @Schema(description = "작성자명", example = "홍길동")
    private String name;

    @Schema(description = "작성자 회원 ID", example = "user123")
    private String id;

    @Schema(description = "동영상 URL", example = "https://www.youtube.com/watch?v=...")
    private String video;

    @Schema(description = "조회수", example = "100")
    private Integer hit;

    @Schema(description = "공개 여부 (1: 공개, 2: 비공개)", example = "1")
    private String flag;

    @Schema(description = "첨부파일 목록")
    private List<FileInfo> files;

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

    @Schema(description = "현재 사용자가 작성한 글 여부", example = "true")
    private Boolean isMine;

    @Schema(description = "팝업 노출 여부 (Y/N)", example = "N")
    private String popupYn;

    @Schema(description = "팝업 노출 시작일시 (yyyy-MM-ddTHH:mm)", example = "2026-03-27T09:00")
    private String popupStartAt;

    @Schema(description = "팝업 노출 종료일시 (yyyy-MM-ddTHH:mm)", example = "2026-03-27T18:00")
    private String popupEndAt;

    @Schema(description = "팝업 노출 우선순위 (오름차순)", example = "1")
    private Integer popupPriority;

    @Schema(description = "팝업 메타 원본", hidden = true)
    private String contentTemp;

    @Schema(description = "댓글 총 개수", example = "15")
    private Integer replyCount;

    @Schema(description = "댓글 목록 (계층 구조 포함)")
    private List<ReplyListRes> replies;

    @Schema(description = "작성자 정보 (OWNER/ADMIN에게만 제공)")
    private AuthorInfo author;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    @Schema(description = "첨부파일 정보")
    public static class FileInfo {
        @Schema(description = "파일 OID", example = "1")
        private Integer oid;

        @Schema(description = "파일 인덱스 (1~5)", example = "1")
        private Integer index;

        @Schema(description = "파일명 (UUID + 확장자)", example = "a1b2c3d4-e5f6-4789-b012-345678901234.pdf")
        private String fname;

        @Schema(description = "원본 파일명", example = "example.pdf")
        private String originName;

        @Schema(description = "파일 크기 (바이트)", example = "1024000")
        private String fsize;

        @Schema(description = "다운로드 횟수", example = "10")
        private Integer down;

        @Schema(description = "이미지 너비 (이미지 파일인 경우)", example = "800")
        private Integer imgWidth;

        @Schema(description = "이미지 높이 (이미지 파일인 경우)", example = "600")
        private Integer imgHeight;

        @Schema(description = "파일 데이터 (Base64 인코딩)")
        private String file;

        /**
         * FileRes를 FileInfo로 변환 (인덱스 포함)
         * - fname: UUID + 확장자 (파일 저장명)
         * - originName: 원본 파일명
         * - fsize: 실제 파일 크기 (바이트)
         * - file: Base64 인코딩된 파일 데이터
         * - oid: 파일 OID
         */
        public static FileInfo from(FileRes fileRes, int index) {
            return FileInfo.builder()
                    .oid(fileRes.getOid())
                    .index(index)
                    .fname(fileRes.getName())  // ✅ UUID + 확장자
                    .originName(fileRes.getOriginName())  // ✅ 원본 파일명
                    .fsize(String.valueOf(fileRes.getFileSize()))  // ✅ 실제 파일 크기 (바이트)
                    .down(0)
                    .imgWidth(null)
                    .imgHeight(null)
                    .file(fileRes.getFile())  // ✅ Base64 인코딩 데이터
                    .build();
        }
    }
}
