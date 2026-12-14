package com.healingsam.angeljournal.user.statistics.wait.mapper;

import com.healingsam.angeljournal.user.statistics.wait.dto.req.WaitStatusSearchReq;
import com.healingsam.angeljournal.user.statistics.wait.dto.row.WaitStatusRow;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 대기 현황 Mapper
 */
@Mapper
public interface WaitStatusMapper {

    /**
     * 대기 현황 목록 조회
     *
     * @param request 검색 조건
     * @return 대기 현황 목록
     */
    List<WaitStatusRow> selectWaitStatusList(WaitStatusSearchReq request);

    /**
     * 다중 삭제 (Soft Delete)
     *
     * @param waitOids 삭제할 대기 OID 목록
     * @return 삭제된 행 수
     */
    int deleteWaitStatusByOids(@Param("waitOids") List<Integer> waitOids);
}
