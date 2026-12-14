package com.hanahearing.sms.template.service;

import com.hanahearing.domain.SmsTemplates;
import com.hanahearing.sms.template.dto.request.CreateSmsTemplatesReq;
import com.hanahearing.sms.template.dto.request.FindSmsTemplatesReq;
import com.hanahearing.sms.template.dto.request.UpdateSmsTemplatesReq;
import com.hanahearing.sms.template.dto.response.FindSmsTemplatesRes;
import com.hanahearing.sms.template.mapper.SmsTemplateMapper;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class SmsTemplateService {

	private final SmsTemplateMapper smsTemplateMapper;

	@Transactional
	public Integer createSmsTemplates(Integer franchiseId, CreateSmsTemplatesReq req) {
		SmsTemplates smsTemplates = req.toEntity(franchiseId);
		smsTemplateMapper.createSmsTemplates(smsTemplates);
		return smsTemplates.getSmsTemplatesId();
	}

	@Transactional(readOnly = true)
	public List<FindSmsTemplatesRes> findSmsTemplatesList(FindSmsTemplatesReq req) {
		List<SmsTemplates> findSmsTemplates = smsTemplateMapper.findSmsTemplatesList(req);
		return FindSmsTemplatesRes.fromEntities(findSmsTemplates);
	}

	@Transactional(readOnly = true)
	public SmsTemplates getSmsTemplates(Integer smsTemplatesId) {
		return smsTemplateMapper.getSmsTemplates(smsTemplatesId);
	}

	@Transactional
	public Integer updateSmsTemplates(Integer smsTemplatesId, UpdateSmsTemplatesReq req) {
		SmsTemplates smsTemplates = smsTemplateMapper.getSmsTemplates(smsTemplatesId);
		SmsTemplates newSmsTemplates = req.toEntity(smsTemplates);
		smsTemplateMapper.updateSmsTemplates(newSmsTemplates);
		return newSmsTemplates.getSmsTemplatesId();
	}

	@Transactional
	public void deleteSmsTemplates(Integer smsTemplatesId) {
		smsTemplateMapper.deleteSmsTemplates(smsTemplatesId);
	}
}
