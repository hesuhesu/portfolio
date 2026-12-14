package com.hanahearing.alert.mapper;

import com.hanahearing.alert.dto.req.GetAlertPopperReq;
import com.hanahearing.alert.dto.req.GetAlertReq;
import com.hanahearing.board.dto.model.ConfirmerData;
import com.hanahearing.board.dto.model.FranchiseConfirmationData;
import com.hanahearing.domain.Alert;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface AlertMapper {

	List<Alert> getAlert(GetAlertReq req);

	int getAlertCount(GetAlertReq req);

	int getUnreadCount(GetAlertReq req);

	Long updateAlertRead(Integer alertId);

	void updateAlertReadByNoticesAndUser(@Param("noticesId") Integer noticesId,
			@Param("userId") Integer userId);

	Long deleteAlert(Integer alertId);

	List<Alert> getAlertPopper(GetAlertPopperReq req);

	Long updateAlertShow(Integer alertId);

	/** 토스트 큐 대기 알림(is_show=false) 전부 표시됨 처리 — popper와 동일한 공지 제외 */
	int dismissAllAlertShowForUser(@Param("userId") Integer userId,
			@Param("excludeNoticeAlerts") Boolean excludeNoticeAlerts);

	Long createAlert(Integer refId, String refType, String title, Integer userId,
			Integer franchiseId);

	List<Integer> getAlertTargetNotice(@Param("targetBrand") String targetBrand);

	List<Integer> getAlertTargetNoticeExcludeStaff(@Param("targetBrand") String targetBrand);

	List<Integer> getAlertTargetOrderAndReturns();

	List<Integer> getAlertTargetUnpaid(Integer franchiseId);

	// 공지사항별 확인한 가맹점 목록
	List<FranchiseConfirmationData> findConfirmedFranchiseListByNoticesId(
			@Param("noticesId") Integer noticesId,
			@Param("targetBrand") String targetBrand);

	// 공지사항별 미확인 가맹점 목록
	List<FranchiseConfirmationData> findUnconfirmedFranchiseListByNoticesId(
			@Param("noticesId") Integer noticesId,
			@Param("targetBrand") String targetBrand);

	// 공지사항별 모든 확인자 목록 (가맹점별 그룹핑용)
	List<ConfirmerData> findAllConfirmersByNoticesId(@Param("noticesId") Integer noticesId,
			@Param("targetBrand") String targetBrand);

	// 사용자가 읽지 않은 공지사항 ID 목록 조회
	List<Integer> getUnreadNoticeIdsByUserId(@Param("userId") Integer userId);

	// 설문 조회 기록 존재 여부 확인 (중복 방지)
	boolean existsSurveyView(@Param("surveyId") int surveyId, @Param("userId") int userId);

	// Alert 삽입 (설문 조회 기록)
	void insertAlert(Alert alert);
}
