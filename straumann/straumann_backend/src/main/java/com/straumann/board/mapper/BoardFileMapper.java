package com.straumann.board.mapper;

import com.straumann.board.dto.req.UploadBoardFileReq;
import com.straumann.board.dto.res.SelectDeleteBoardFileRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface BoardFileMapper {
    void insertBoardFile(@Param("req") UploadBoardFileReq uploadBoardFileReq);

    List<UploadBoardFileReq> selectBoardFile(Long boardId);

    List<Long> getFilePK(Long boardId);

    List<SelectDeleteBoardFileRes> selectDeleteBoardFile(Long boardId);

    void deleteBoardFile(Long boardId);
}
