package com.straumann.board.mapper;

import com.straumann.board.dto.req.GetBoardListReq;
import com.straumann.board.dto.req.PatchBoardReq;
import com.straumann.board.dto.req.UploadBoardReq;
import com.straumann.board.dto.res.GetBoardListRes;
import com.straumann.board.dto.res.GetBoardRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface BoardMapper {
    void insertBoard(@Param("req") UploadBoardReq req);
    GetBoardRes selectBoard(Long id);
    void increaseViewCount(Long id);
    List<GetBoardListRes> getBoardListRes(@Param("req") GetBoardListReq req);
    Long getBoardCount();
    void updateBoard(@Param("req") PatchBoardReq req);
    void deleteBoard(Long id);
}
