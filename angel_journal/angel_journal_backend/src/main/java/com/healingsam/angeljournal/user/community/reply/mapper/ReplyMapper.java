package com.healingsam.angeljournal.user.community.reply.mapper;

import com.healingsam.angeljournal.user.community.reply.dto.res.ReplyListRes;
import com.healingsam.angeljournal.user.domain.Reply;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface ReplyMapper {

    /**
     * 댓글 목록 조회 (게시글별)
     */
    List<ReplyListRes> selectReplyList(
            @Param("comId") Integer comId,
            @Param("currentMemberOid") Integer currentMemberOid,
            @Param("currentAdminYn") String currentAdminYn
    );

    /**
     * 댓글 생성
     */
    int insertReply(Reply reply);

    /**
     * 댓글 수정
     */
    int updateReply(Reply reply);

    /**
     * 댓글 삭제 (하드 삭제)
     */
    int deleteReply(@Param("oid") Integer oid);

    /**
     * OID로 댓글 조회
     */
    Reply selectByOid(@Param("oid") Integer oid);

    /**
     * 게시글 OID로 댓글 전체 삭제 (게시글 삭제 시 사용)
     */
    int deleteRepliesByComId(@Param("comId") Integer comId);

    /**
     * 부모 댓글 OID로 자식 댓글 조회
     */
    List<Reply> selectChildReplies(@Param("parentReplyOid") Integer parentReplyOid);

    /**
     * 부모 댓글 OID로 자식 댓글 삭제
     */
    int deleteChildReplies(@Param("parentReplyOid") Integer parentReplyOid);
}
