package com.healingsam.angeljournal.owner.community.mapper;

import com.healingsam.angeljournal.user.domain.Community;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * Owner 전용 커뮤니티 매퍼
 * Owner는 공지사항 및 모든 게시글에 대한 관리 권한을 가짐
 */
@Mapper
public interface OwnerCommunityMapper {

    /**
     * 게시글 공개/비공개 상태 변경 (Owner 전용)
     */
    int updateFlag(@Param("oid") Integer oid, @Param("flag") String flag);

    /**
     * 공지사항 생성
     */
    int insertNotice(Community community);

    /**
     * 공지사항 수정
     */
    int updateNotice(Community community);

    /**
     * 공지사항 삭제
     */
    int deleteNotice(@Param("oid") Integer oid);

    /**
     * 공지사항 다중 삭제
     */
    int deleteNoticesByOids(@Param("oids") List<Integer> oids);

    /**
     * QNA 삭제 (category=2만)
     */
    int deleteQna(@Param("oid") Integer oid);

    /**
     * QNA 다중 삭제 (category=2만)
     */
    int deleteQnasByOids(@Param("oids") List<Integer> oids);

    /**
     * 모든 게시글 수정 (Owner 권한)
     */
    int updateAnyCommunity(Community community);

    /**
     * OID로 커뮤니티 게시글 조회 (공통 쿼리)
     */
    Community selectByOid(@Param("oid") Integer oid);

    /**
     * 게시글의 댓글 개수 조회
     */
    Integer selectReplyCountByComId(@Param("comId") Integer comId);
}
