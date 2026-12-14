package com.hanahearing.sms.template.mapper;

import com.hanahearing.domain.SmsTemplates;
import com.hanahearing.sms.template.dto.request.FindSmsTemplatesReq;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface SmsTemplateMapper {

	void createSmsTemplates(SmsTemplates smsTemplates);

	List<SmsTemplates> findSmsTemplatesList(FindSmsTemplatesReq req);

	SmsTemplates getSmsTemplates(Integer smsTemplatesId);

	void updateSmsTemplates(SmsTemplates smsTemplates);

	void deleteSmsTemplates(Integer smsTemplatesId);
}
