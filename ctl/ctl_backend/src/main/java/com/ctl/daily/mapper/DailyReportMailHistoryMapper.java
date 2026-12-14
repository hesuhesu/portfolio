package com.ctl.daily.mapper;

import com.ctl.common.entity.DailyReportMailHistory;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface DailyReportMailHistoryMapper {

    boolean existsByMessageId(String messageId);

    void insert(DailyReportMailHistory history);
}
