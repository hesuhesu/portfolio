package com.healingsam.angeljournal.user.domain.bang1004;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
@Schema(description = "게시글(g5_write_1004_doc) 정보")
public class G5Write1004Doc {

    @Schema(description = "게시글 ID")
    private Integer wrId;

    @Schema(description = "게시글 번호 (정렬용)")
    private Integer wrNum;

    @Schema(description = "답글 단계 (예: A, AA)")
    private String wrReply;

    @Schema(description = "부모 글 ID")
    private Integer wrParent;

    @Schema(description = "댓글 여부 (0: 글, 1: 댓글)")
    private Integer wrIsComment;

    @Schema(description = "댓글 개수")
    private Integer wrComment;

    @Schema(description = "댓글 단계")
    private String wrCommentReply;

    @Schema(description = "카테고리명")
    private String caName;

    @Schema(description = "옵션 (html1, html2, secret, mail)")
    private String wrOption;

    @Schema(description = "제목")
    private String wrSubject;

    @Schema(description = "내용")
    private String wrContent;

    @Schema(description = "SEO용 제목")
    private String wrSeoTitle;

    @Schema(description = "링크1")
    private String wrLink1;

    @Schema(description = "링크2")
    private String wrLink2;

    @Schema(description = "링크1 클릭수")
    private Integer wrLink1Hit;

    @Schema(description = "링크2 클릭수")
    private Integer wrLink2Hit;

    @Schema(description = "조회수")
    private Integer wrHit;

    @Schema(description = "추천수")
    private Integer wrGood;

    @Schema(description = "비추천수")
    private Integer wrNogood;

    @Schema(description = "작성자 아이디")
    private String mbId;

    @Schema(description = "비밀번호")
    private String wrPassword;

    @Schema(description = "작성자명")
    private String wrName;

    @Schema(description = "작성자 이메일")
    private String wrEmail;

    @Schema(description = "홈페이지")
    private String wrHomepage;

    @Schema(description = "작성일시")
    private LocalDateTime wrDatetime;

    @Schema(description = "첨부파일 개수")
    private Integer wrFile;

    @Schema(description = "최근 수정일자 문자열 (yyyy-MM-dd HH:mm:ss)")
    private String wrLast;

    @Schema(description = "작성자 IP")
    private String wrIp;

    @Schema(description = "Facebook 사용자명")
    private String wrFacebookUser;

    @Schema(description = "Twitter 사용자명")
    private String wrTwitterUser;

    @Schema(description = "예비 필드1")
    private String wr1;

    @Schema(description = "예비 필드2")
    private String wr2;

    @Schema(description = "예비 필드3")
    private String wr3;

    @Schema(description = "예비 필드4")
    private String wr4;

    @Schema(description = "예비 필드5")
    private String wr5;

    @Schema(description = "예비 필드6")
    private String wr6;

    @Schema(description = "예비 필드7")
    private String wr7;

    @Schema(description = "예비 필드8")
    private String wr8;

    @Schema(description = "예비 필드9")
    private String wr9;

    @Schema(description = "예비 필드10")
    private String wr10;

    @Schema(description = "추가 필드11")
    private String wr11;

    @Schema(description = "댓글 상단 고정 여부 (0: 일반, 1: 고정)")
    private Integer wrComTop;
}