package com.hanahearing.sms.senderNumbers.mapper;

import com.hanahearing.domain.SenderNumbers;
import com.hanahearing.sms.senderNumbers.dto.model.SenderNumbersData;
import com.hanahearing.sms.senderNumbers.dto.request.FindSenderNumbersReq;
import com.hanahearing.sms.senderNumbers.dto.request.UpdateSenderNumbersStatusReq;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface SmsSenderNumbersMapper {

	List<SenderNumbersData> findSenderNumbersList(FindSenderNumbersReq req);

	int findSenderNumbersCount(FindSenderNumbersReq req);

	int createSenderNumbers(SenderNumbers senderNumbers);

	SenderNumbers getSenderNumbers(Integer senderNumbersId);

	void updateSenderNumbers(SenderNumbers senderNumbers);

	void deleteSenderNumbers(Integer senderNumbersId);

	String getDefaultNumberByFranchise(Long franchiseId);

	void updateDefaultNumber(UpdateSenderNumbersStatusReq req);
}
