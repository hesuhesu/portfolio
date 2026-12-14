package com.hanahearing.incentive.mapper;

import com.hanahearing.domain.HqProcessHistory;
import com.hanahearing.hqprocesshistory.dto.SearchHqProcessHistoryReq;
import com.hanahearing.incentive.dto.IncentiveListData;
import com.hanahearing.incentive.dto.IncentiveReq;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface IncentiveMapper {



	List<IncentiveListData> getIncentiveList(IncentiveReq req);

	int getIncentiveListCount(IncentiveReq req);

		Long getIncentiveTotal(IncentiveReq req);


}

