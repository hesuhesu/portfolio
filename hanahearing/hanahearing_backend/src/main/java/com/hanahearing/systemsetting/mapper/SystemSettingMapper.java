package com.hanahearing.systemsetting.mapper;

import com.hanahearing.domain.SystemSetting;
import org.apache.ibatis.annotations.Mapper;


@Mapper
public interface SystemSettingMapper {

// select
	SystemSetting readSystemSetting();






//	insert

	void insertSystemSetting(SystemSetting systemSetting);





//	update

	void markOtherSettingsAsDeleted(int settingId);

}
