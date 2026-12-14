package com.hanahearing.sms.scheduled.mapper;

import com.hanahearing.sms.scheduled.dto.model.SmsScheduledItemData;
import com.hanahearing.sms.scheduled.dto.request.GetSmsScheduledFormReq;
import com.hanahearing.sms.scheduled.dto.request.GetSmsScheduledReq;
import com.hanahearing.sms.scheduled.dto.request.ToggleSmsScheduledActiveReq;
import com.hanahearing.sms.scheduled.dto.request.UpdateSmsScheduledFormReq;
import com.hanahearing.sms.scheduled.dto.response.GetSmsScheduledFormRes;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface SmsScheduledMapper {

	List<SmsScheduledItemData> getSms(GetSmsScheduledReq req);

	List<String> getSmsCustomerNameList(String customerIdString);

	/** 발송 기준과 동일: 기본 연락처 우선, 없으면 첫 번호 */
	String getSmsReceiverNumber(String customerIdString);

	Long getSmsCount(GetSmsScheduledReq req);

	void cancelSmsScheduled(String msgId);

	GetSmsScheduledFormRes getSmsScheduledForm(GetSmsScheduledFormReq req);

	Boolean getSmsIsEnable(Integer franchiseId, String type);

	Long insertSmsScheduledForm(UpdateSmsScheduledFormReq req);

	Long updateSmsScheduledForm(UpdateSmsScheduledFormReq req);

	Long toggleSmsScheduledActive(ToggleSmsScheduledActiveReq req);
}
