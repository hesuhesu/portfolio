package com.healingsam.angeljournal.user.community.dto.res;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.healingsam.angeljournal.user.member.dto.res.AuthorInfo;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "공지사항 목록 조회 응답")
public class NoticeListRes {

    @Schema(description = "게시글 OID", example = "1")
    private Integer oid;

    @Schema(description = "제목", example = "공지사항 제목")
    private String title;

    @Schema(description = "작성자명", example = "홍길동")
    private String name;

    @Schema(description = "작성자 회원 ID", example = "user123")
    private String id;

    @Schema(description = "조회수", example = "100")
    private Integer hit;

    @Schema(description = "공개 여부 (1: 공개, 2: 비공개)", example = "1")
    private String flag;

    @Schema(description = "첨부파일 개수", example = "2")
    private Integer fileCount;

    @Schema(description = "댓글 개수", example = "5")
    private Integer replyCount;

    @Schema(description = "등록 일시", example = "2025-11-11 10:00:00")
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시", example = "2025-11-11 15:00:00")
    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime updateDt;

    @Schema(description = "등록자 OID", example = "1")
    private Integer registMemoid;

    @Schema(description = "최근 24시간 내 등록된 글 여부", example = "true")
    private Boolean isNew;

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

    @Schema(description = "작성자 정보 (OWNER/ADMIN에게만 제공)")
    private AuthorInfo author;
}
