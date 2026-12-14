package com.hanahearing.call.history.mapper;

import com.hanahearing.call.history.dto.res.CallHistoryPhoneNumberListRes;
import com.hanahearing.domain.CallHistoryCustomerPhoneNumber;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface CallHistoryCustomerPhoneNumberMapper {

    CallHistoryPhoneNumberListRes selectCallHistoryMappingList(
            String phoneNumber, Integer franchiseId);

    CallHistoryCustomerPhoneNumber selectByEventId(String eventId, Integer callHistoryId);

    List<Integer> selectByCustomerId(Long customerId);

    Boolean hasCustomerPhoneNumber(Integer callHistoryId, String phoneNumber, String eventId);

    Integer insertCallHistoryCustomerPhoneNumber(
        CallHistoryCustomerPhoneNumber callHistoryCustomerPhoneNumber);

    Integer updateCustomerPhoneNumberId(Integer callHistoryCustomerPhoneNumberId,
        Integer customerPhoneNumberId);

    /**
     * 동일 전화번호·동일 가맹점의 미연결(customer_phone_number_id IS NULL) 통화기록을 모두 해당 고객 전화번호로 연결.
     * 이미 연결된 기록은 변경하지 않음.
     *
     * @return 업데이트된 행 수
     */
    int updateUnlinkedByPhoneNumberAndFranchise(String phoneNumber, Integer franchiseId,
        Integer customerPhoneNumberId);

    Integer deleteCallHistoryCustomerPhoneNumber(Integer callHistoryId);
}
