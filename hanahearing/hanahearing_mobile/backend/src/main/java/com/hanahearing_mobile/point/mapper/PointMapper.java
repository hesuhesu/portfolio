package com.hanahearing_mobile.point.mapper;

import com.hanahearing_mobile.point.domain.Gift;
import com.hanahearing_mobile.point.domain.GiftCoupon;
import com.hanahearing_mobile.point.domain.PointBalance;
import com.hanahearing_mobile.point.domain.PointCashExchange;
import com.hanahearing_mobile.point.domain.PointHistory;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/** 포인트 잔액·이력·기프트 MyBatis Mapper */
@Mapper
public interface PointMapper {

	PointBalance selectBalanceByAppCodeId(@Param("appCodeId") Long appCodeId);

	PointBalance selectBalanceForUpdate(@Param("appCodeId") Long appCodeId);

	int insertBalance(PointBalance balance);

	int updateBalance(@Param("appCodeId") Long appCodeId, @Param("balance") Long balance);

	int insertHistory(PointHistory history);

	List<PointHistory> selectHistoryByAppCodeId(
			@Param("appCodeId") Long appCodeId,
			@Param("offset") int offset,
			@Param("limit") int limit);

	long countHistoryByAppCodeId(@Param("appCodeId") Long appCodeId);

	List<Gift> selectGiftList();

	Gift selectGiftById(@Param("giftId") Long giftId);

	int insertGiftCoupon(GiftCoupon coupon);

	List<GiftCoupon> selectGiftCouponsByAppCodeId(@Param("appCodeId") Long appCodeId);

	GiftCoupon selectGiftCouponById(
			@Param("giftCouponId") Long giftCouponId, @Param("appCodeId") Long appCodeId);

	int markGiftCouponUsed(
			@Param("giftCouponId") Long giftCouponId,
			@Param("appCodeId") Long appCodeId,
			@Param("usedAt") java.time.LocalDateTime usedAt);

	int insertPointCashExchange(PointCashExchange exchange);

	int updatePointCashExchangeHistoryId(
			@Param("pointCashExchangeId") Long pointCashExchangeId,
			@Param("pointHistoryId") Long pointHistoryId);

	/** 동일 기기(fcm_token) · 당일 · 회차 — 다른 앱코드 EMA 적립 여부 */
	boolean existsEmaEarnByOtherAppCodeOnDeviceForRound(
			@Param("fcmToken") String fcmToken,
			@Param("appCodeId") Long appCodeId,
			@Param("earnDate") java.time.LocalDate earnDate,
			@Param("dailySequence") int dailySequence);

	/** 동일 앱코드 · 목표 회차 마일스톤 보너스 적립 여부 */
	boolean existsMilestoneEarnByAppCodeId(
			@Param("appCodeId") Long appCodeId, @Param("targetRounds") int targetRounds);

	/** 적립금 정책값 조회 (mo_config_point) */
	long selectPointConfigValue(@Param("policyName") String policyName);
}
