package com.hanahearing.alert.controller;

import com.hanahearing.alert.dto.req.GetAlertPopperReq;
import com.hanahearing.alert.dto.req.GetAlertReq;
import com.hanahearing.alert.dto.res.GetAlertPopperRes;
import com.hanahearing.alert.dto.res.GetAlertRes;
import com.hanahearing.alert.service.AlertService;
import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import com.hanahearing.board.policy.NoticeAccessPolicy;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/alert")
@Tag(name = "알림 관리 컨트롤러", description = "")
public class AlertController {

	private final AlertService alertService;
	private final NoticeAccessPolicy noticeAccessPolicy;

	@GetMapping("list")
	@Operation(summary = "상단 내 알림 목록 조회", description = "페이지네이션 있음")
	public ResponseEntity<GetAlertRes> getAlertList(@AuthenticationPrincipal User user,
			GetAlertReq getAlertReq) {
		getAlertReq.setUserId(user.getUserId());
		getAlertReq.setExcludeNoticeAlerts(noticeAccessPolicy.isBlocked(user));

		return DefaultRes.build(alertService.getAlert(getAlertReq));
	}

	@PutMapping("list/{alertId}")
	@Operation(summary = "상단 내 알림 읽음 처리", description = "")
	public ResponseEntity updateAlertListRead(@PathVariable(value = "alertId") Integer alertId) {
		alertService.updateAlertRead(alertId);

		return DefaultRes.buildUpdateMsg();
	}

	@DeleteMapping("list/{alertId}")
	@Operation(summary = "상단 내 알림 삭제", description = "")
	public ResponseEntity deleteAlertList(@PathVariable(value = "alertId") Integer alertId) {
		alertService.deleteAlert(alertId);

		return DefaultRes.buildDeleteMsg();
	}

	@GetMapping("popper")
	@Operation(summary = "하단 알림 토스트 조회", description = """
			1. 알림 표시할 때 eventListner 대신 30초 마다 이 API 호출하여 신규 알림이 있는지 확인하는 방식 사용
			2. 화면에 표시되는 알림 토스트는 Queue 형식으로, 한번에 최대 10개까지 표시 가능
			3. 이 API 리로드 시, 알림 토스트 Queue에 비어있는 사이즈 만큼 재조회
			4. ex) 현재 화면에 표시되는 알림 토스트가 7개면, 리로드 시 최대 3개 까지만 데이터 가져와서 알림 토스트 Queue에 삽입(화면에 표시)
			5. ex2) 화면에 알림 토스트가 10개가 표시되고 있으면 리로드 중단
			6. Queue가 꽉 차면 뒤에 발생한 알림 표시가 지연되는 문제 있을 수 있는데, 이는 고려치 않음
			""")
	public ResponseEntity<GetAlertPopperRes> getAlertPopper(@AuthenticationPrincipal User user,
			GetAlertPopperReq getAlertPopperReq) {
		getAlertPopperReq.setUserId(user.getUserId());
		getAlertPopperReq.setExcludeNoticeAlerts(noticeAccessPolicy.isBlocked(user));

		return DefaultRes.build(alertService.getAlertPopper(getAlertPopperReq));
	}

	@PutMapping("popper/dismiss-all")
	@Operation(summary = "하단 토스트 큐 일괄 비우기", description = """
			토스트 popper 대기분(is_show=false) 전체에 is_show=true 반영.
			is_read 및 상단 미읽음 배지는 변경하지 않음.
			공지 차단 계정은 getAlertPopper와 동일하게 ref_type='N' 행은 제외.""")
	public ResponseEntity<?> dismissAllPopper(@AuthenticationPrincipal User user) {
		alertService.dismissAllToastQueueAlerts(user.getUserId(),
				noticeAccessPolicy.isBlocked(user));

		return DefaultRes.buildUpdateMsg();
	}
}
