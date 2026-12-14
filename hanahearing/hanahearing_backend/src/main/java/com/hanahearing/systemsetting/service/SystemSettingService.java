package com.hanahearing.systemsetting.service;


import com.hanahearing.domain.SystemSetting;
import com.hanahearing.systemsetting.mapper.SystemSettingMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class SystemSettingService {

	private final SystemSettingMapper systemSettingMapper;


	public SystemSetting readSystemSetting() {


		return systemSettingMapper.readSystemSetting();
	}


	@Transactional
	public SystemSetting insertSystemSetting(SystemSetting systemSetting) {

		systemSettingMapper.insertSystemSetting(systemSetting);

		systemSettingMapper.markOtherSettingsAsDeleted(systemSetting.getSettingId());

		return readSystemSetting();
	}



}
