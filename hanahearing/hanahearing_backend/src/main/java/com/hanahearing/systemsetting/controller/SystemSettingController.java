package com.hanahearing.systemsetting.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.SystemSetting;
import com.hanahearing.systemsetting.service.SystemSettingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/systemSetting")
@Tag(name = "설정 관리", description = "설정 관리 API")
public class SystemSettingController {

	private final SystemSettingService systemSettingService;



	//	설정 조회
	@GetMapping
	@Operation(summary = "설정 조회")
	public ResponseEntity<SystemSetting> getSystemSetting() {

		return DefaultRes.build(systemSettingService.readSystemSetting());
	}

	// 설정 등록
	@PostMapping
	@Operation(summary = "설정 등록")
	public ResponseEntity<SystemSetting> insertSystemSetting(@RequestBody SystemSetting req) {

		return DefaultRes.buildSaveMsg(systemSettingService.insertSystemSetting(req));
	}

}
