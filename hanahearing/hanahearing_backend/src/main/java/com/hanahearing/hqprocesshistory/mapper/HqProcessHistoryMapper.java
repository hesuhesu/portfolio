package com.hanahearing.hqprocesshistory.mapper;

import com.hanahearing.domain.HqProcessHistory;
import com.hanahearing.hqprocesshistory.dto.SearchHqProcessHistoryReq;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface HqProcessHistoryMapper {



	List<HqProcessHistory> getHqProcessHistoryList(SearchHqProcessHistoryReq req);

  int getHqProcessHistoryListCount(SearchHqProcessHistoryReq req);

	void insertHqProcessHistory(HqProcessHistory hqProcessHistory);


}

