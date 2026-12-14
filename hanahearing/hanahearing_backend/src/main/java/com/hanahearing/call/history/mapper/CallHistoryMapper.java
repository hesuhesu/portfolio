package com.hanahearing.call.history.mapper;

import com.hanahearing.call.history.dto.CallCardData;
import com.hanahearing.domain.CallHistory;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface CallHistoryMapper {

    CallHistory selectCallHistoryById(Integer callHistoryId);

    CallHistory selectByIdAndEventIdAndPhoneNumber(Integer callHistoryId, String eventId,
        String phoneNumber);

    CallHistory selectByPhoneNumberAndEventId(String phoneNumber, String eventId);

    Integer insertCallHistory(CallHistory callHistory);

    Integer updateCallHistory(CallHistory callHistory);

    /** franchise_id 가 NULL 일 때만 채움 (다PC POST enrich) */
    Integer updateFranchiseIdIfNull(@Param("callHistoryId") Integer callHistoryId,
        @Param("franchiseId") Integer franchiseId);

    Integer deleteCallHistory(Integer callHistoryId);

    Integer deleteByIdAndEventId(Integer callHistoryId, String eventId);

    List<CallCardData> selectCallHistoryForMiddleCard(Long franchiseId, Long customerId, String startDate, String endDate, String date);

    Integer patchMemo(Long id, String memo);
}
