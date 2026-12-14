package com.hanahearing.alert.service;

import com.hanahearing.account.postpaid.service.PostpaidService;
import com.hanahearing.alert.dto.req.GetAlertPopperReq;
import com.hanahearing.alert.dto.req.GetAlertReq;
import com.hanahearing.alert.dto.res.GetAlertPopperRes;
import com.hanahearing.alert.dto.res.GetAlertRes;
import com.hanahearing.alert.mapper.AlertMapper;
import com.hanahearing.domain.Alert;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.service.FranchiseService;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@AllArgsConstructor
public class AlertService {

	private final AlertMapper alertMapper;
	private final FranchiseService franchiseService;
	private final PostpaidService postpaidService;

	public GetAlertRes getAlert(GetAlertReq req) {
		List<Alert> alertDataList = alertMapper.getAlert(req);
		int totalCount = alertMapper.getAlertCount(req);
		int unreadCount = alertMapper.getUnreadCount(req);

		return GetAlertRes.builder()
				.alertDataList(alertDataList)
				.totalCount(totalCount)
				.unreadCount(unreadCount)
				.build();
	}

	@Transactional
	public void updateAlertRead(Integer alertId) {
		Long result = alertMapper.updateAlertRead(alertId);

		if (result != 1) {
			throw new CommonException(ExceptionCode.ALERT_FAILED_UPDATE_READ);
		}
	}

	@Transactional
	public void deleteAlert(Integer alertId) {
		Long result = alertMapper.deleteAlert(alertId);

		if (result != 1) {
			throw new CommonException(ExceptionCode.ALERT_FAILED_DELETE);
		}
	}

	@Transactional
	public GetAlertPopperRes getAlertPopper(GetAlertPopperReq req) {
		List<Alert> alertDataList = alertMapper.getAlertPopper(req);

		// 실시간 알림 표시하려는 데이터들 show flag 변경
		if (alertDataList != null && !alertDataList.isEmpty()) {
			alertDataList.forEach(alert -> {
				Long result = alertMapper.updateAlertShow(alert.getAlertId());

				if (result != 1) {
					throw new CommonException(ExceptionCode.ALERT_FAILED_UPDATE_SHOW);
				}
			});
		}

		return GetAlertPopperRes.builder()
				.alertDataList(alertDataList)
				.build();
	}

	/** 토스트 popper 대기분(is_show=false)만 일괄 표시 처리. is_read·미읽음 카운트는 변경하지 않음(멱등). */
	@Transactional
	public void dismissAllToastQueueAlerts(Integer userId, Boolean excludeNoticeAlerts) {
		alertMapper.dismissAllAlertShowForUser(userId, excludeNoticeAlerts);
	}

	/**
	 * 다음 메소드와 함께 사용 가능함:
	 *
	 * @see AlertService#getAlertTarget
	 */
	@Transactional
	public void createAlert(Integer refId, String refType, String title, List<Integer> userIdList) {
		if (userIdList != null && !userIdList.isEmpty()) {
			userIdList.forEach(userId -> {
				Long result = alertMapper.createAlert(refId, refType, title, userId, null);

				if (result != 1) {
					throw new CommonException(ExceptionCode.ALERT_FAILED_CREATE);
				}
			});
		}
	}

	/**
	 * 다음 메소드와 함께 사용 가능함:
	 *
	 * @see AlertService#getAlertTarget
	 */
	@Transactional
	public void createAlert(Integer refId, String refType, String title, List<Integer> userIdList,
			Integer franchiseId) {
		if (userIdList != null && !userIdList.isEmpty()) {
			userIdList.forEach(userId -> {
				Long result = alertMapper.createAlert(refId, refType, title, userId,
						franchiseId);

				if (result != 1) {
					throw new CommonException(ExceptionCode.ALERT_FAILED_CREATE);
				}
			});
		}
	}

	/**
	 * 알림 수신 받는 대상 + 알림 전송 할지 Validation 하는 Method
	 * <br>
	 * role 1 = 본부 사용자 / role 2 = 가맹점주 / role 3 = 가맹점 직원
	 * <br>
	 *
	 * @param refType <p>N: 공지사항 알림, 가맹점 사용자 전체에 발송(role이 2, 3인 유저)<p>
	 *                O: 주문 알림 - 본부 사용자 전체 (role이 1인 유저)<p> R: 반품 알림 - 본부 사용자 전체 (role이 1인 유저)
	 */
	@Transactional
	public List<Integer> getAlertTarget(String refType) {
		return getAlertTarget(refType, (String) null);
	}

	/**
	 * 공지 알림 대상. targetBrand 가 HANA/CARE 이면 해당 franchise_brand 소속 유저만.
	 */
	@Transactional
	public List<Integer> getAlertTarget(String refType, String targetBrand) {
		return switch (refType) {
			case "N" -> alertMapper.getAlertTargetNotice(targetBrand);
			case "O", "R" -> alertMapper.getAlertTargetOrderAndReturns();
			default -> throw new CommonException(ExceptionCode.ALERT_FAILED_CREATE);
		};
	}

	/**
	 * 알림 수신 받는 대상 (가맹점 직원 제외) + 알림 전송 할지 Validation 하는 Method
	 * <br>
	 * role 1 = 본부 사용자 / role 2 = 가맹점주 / role 3 = 가맹점 직원
	 * <br>
	 *
	 * @param refType <p>N: 공지사항 알림 - 가맹점주만 발송(role이 2인 유저, role=3 제외)<p>
	 */
	@Transactional
	public List<Integer> getAlertTargetExcludeStaff(String refType) {
		return getAlertTargetExcludeStaff(refType, null);
	}

	/** 직원 제외 공지 알림 대상 (targetBrand 필터 가능). */
	@Transactional
	public List<Integer> getAlertTargetExcludeStaff(String refType, String targetBrand) {
		return switch (refType) {
			case "N" -> alertMapper.getAlertTargetNoticeExcludeStaff(targetBrand);
			default -> throw new CommonException(ExceptionCode.ALERT_FAILED_CREATE);
		};
	}

	/**
	 * 알림 수신 받는 대상 + 알림 전송 할지 Validation 하는 Method
	 * <br>
	 * role 1 = 본부 사용자 / role 2 = 가맹점주 / role 3 = 가맹점 직원
	 * <br>
	 *
	 * @param refType         <p>U: 미납 알림 - 미납 가맹점의 가맹점주 (role이 2인 유저)<p>
	 * @param franchiseIdList 가맹점 ID 목록
	 */
	@Transactional
	public List<Integer> getAlertTarget(String refType, List<Integer> franchiseIdList) {
		if (Objects.equals(refType, "U")) {
			List<Integer> resultList = new ArrayList<>();

			franchiseIdList.forEach(franchiseId -> {
				Long unpaidAmount = postpaidService.getUnpaidAmountByFranchise(franchiseId);

				if (unpaidAmount >= 1500000L) {
					resultList.addAll(alertMapper.getAlertTargetUnpaid(franchiseId));
				}
			});

			return resultList;
		} else {
			throw new CommonException(ExceptionCode.ALERT_FAILED_CREATE);
		}
	}
}
