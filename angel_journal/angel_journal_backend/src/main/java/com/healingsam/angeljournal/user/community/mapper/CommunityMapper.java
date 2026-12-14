package com.healingsam.angeljournal.user.community.mapper;

import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.user.community.dto.req.CommunityListReq;
import com.healingsam.angeljournal.user.community.dto.req.NoticeListReq;
import com.healingsam.angeljournal.user.community.dto.req.QnaListReq;
import com.healingsam.angeljournal.user.community.dto.res.CommunityListRes;
import com.healingsam.angeljournal.user.community.dto.res.NoticeDetailRes;
import com.healingsam.angeljournal.user.community.dto.res.NoticeListRes;
import com.healingsam.angeljournal.user.community.dto.res.PopupNoticeRes;
import com.healingsam.angeljournal.user.community.dto.res.QnaDetailRes;
import com.healingsam.angeljournal.user.community.dto.res.QnaListRes;
import com.healingsam.angeljournal.user.community.enums.CommunityType;
import com.healingsam.angeljournal.user.domain.Community;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface CommunityMapper {

    List<Community> selectCommunitySummaryTop(int limit, CommunityType category);

    /**
     * 커뮤니티 목록 조회 (페이지네이션) - 내부 전용
     * @deprecated Use selectNoticeList() or selectQnaList() instead
     */
    List<CommunityListRes> selectCommunityList(
            @Param("req") CommunityListReq request,
            @Param("page") PaginationReq paginationReq,
            @Param("currentMemberOid") Integer currentMemberOid
    );

    /**
     * 공지사항 목록 조회 (페이지네이션)
     */
    List<NoticeListRes> selectNoticeList(
            @Param("req") NoticeListReq request,
            @Param("page") PaginationReq paginationReq,
            @Param("currentMemberOid") Integer currentMemberOid
    );
    int countNoticeList(
            @Param("req") NoticeListReq request
    );

    List<PopupNoticeRes> selectNoticePopupCandidates();

    /**
     * Q&A 목록 조회 (페이지네이션)
     */
    List<QnaListRes> selectQnaList(
            @Param("req") QnaListReq request,
            @Param("page") PaginationReq paginationReq,
            @Param("currentMemberOid") Integer currentMemberOid,
            @Param("isOwner") boolean isOwner
    );
    int countQnaList(
            @Param("req") QnaListReq request,
            @Param("currentMemberOid") Integer currentMemberOid,
            @Param("isOwner") boolean isOwner
    );

    /**
     * 공지사항 상세 조회
     */
    NoticeDetailRes selectNoticeDetail(
            @Param("oid") Integer oid,
            @Param("currentMemberOid") Integer currentMemberOid
    );

    /**
     * Q&A 상세 조회
     */
    QnaDetailRes selectQnaDetail(
            @Param("oid") Integer oid,
            @Param("currentMemberOid") Integer currentMemberOid
    );

    /**
     * 커뮤니티 게시글 생성
     */
    int insertCommunity(Community community);

    /**
     * 커뮤니티 게시글 수정
     */
    int updateCommunity(Community community);

    /**
     * 커뮤니티 게시글 삭제 (하드 삭제)
     */
    int deleteCommunity(@Param("oid") Integer oid);

    /**
     * 커뮤니티 게시글 다중 삭제 (하드 삭제)
     */
    int deleteCommunitiesByOids(@Param("oids") List<Integer> oids);

    /**
     * 조회수 증가
     */
    int updateHit(@Param("oid") Integer oid);

    /**
     * 공개/비공개 상태 변경
     */
    int updateFlag(@Param("oid") Integer oid, @Param("flag") String flag);

    /**
     * OID로 커뮤니티 게시글 조회
     */
    Community selectByOid(@Param("oid") Integer oid);

    /**
     * 게시글의 댓글 개수 조회
     */
    Integer selectReplyCountByComId(@Param("comId") Integer comId);
}
