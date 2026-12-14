package com.healingsam.angeljournal.user.diary.log.run.history.mapper;

import com.healingsam.angeljournal.user.domain.DiaryLogRunHistory;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface DiaryLogRunHistoryMapper {

    List<DiaryLogRunHistory> selectLastHistory(Integer memberOid, Integer diaryOid);

    List<DiaryLogRunHistory> selectEarlyHistory(Integer memberOid, Integer diaryOid);

    int insertHistory(DiaryLogRunHistory diaryLogRunHistory);

    boolean checkFull(Integer memberOid, Integer diaryOid);

    int deleteByOid(long oid);
}
