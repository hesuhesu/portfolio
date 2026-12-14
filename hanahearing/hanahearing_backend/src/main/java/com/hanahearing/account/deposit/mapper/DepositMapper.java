package com.hanahearing.account.deposit.mapper;

import com.hanahearing.account.deposit.dto.DepositListData;
import com.hanahearing.domain.DepositTransaction;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface DepositMapper {

	// 1. 예치금 사용 내역 저장
	Integer insertDepositTransaction(DepositTransaction transaction);

	Integer updateDepositTransactionRefundInquiryCode(
			@Param("bankTransferInquiryCode") String bankTransferInquiryCode,
			@Param("depositTransactionId") Long depositTransactionId
	);

	Integer deleteDepositTransaction(@Param("depositTransactionId") Long depositTransactionId);

	// 2. 잔액 테이블 upsert
	Integer upsertDepositBalance(@Param("franchiseId") Integer franchiseId,
			@Param("amount") Long amount);

	Integer increaseDepositBalance(@Param("franchiseId") Integer franchiseId,
			@Param("amount") Long amount);

	// 3. 입출금 내역 조회
	List<DepositListData> findDepositHistoryFiltered(
			@Param("franchiseId") Integer franchiseId,
			@Param("type") String type,
			@Param("startDate") LocalDate startDate,
			@Param("endDate") LocalDate endDate,
			@Param("size") int size,
			@Param("offset") int offset,
			@Param("excel") Boolean excel,
			@Param("orderBy") String orderBy
	);

	Long countDepositList(@Param("franchiseId") Integer franchiseId,
			@Param("type") String type,
			@Param("startDate") LocalDate startDate,
			@Param("endDate") LocalDate endDate);

	// 예치금 잔액 조회
	Long findDepositBalance(@Param("franchiseId") Integer franchiseId);

	// 예치금 상세 정보
	DepositTransaction findDepositDetail(@Param("depositTransactionId") Long depositTransactionId);

	DepositListData getDepositPaymentInfoByOrdersId(
			@Param("ordersId") Long ordersId
	);

	void updateDepositRemarks(
			@Param("depositTransactionId") Long depositTransactionId,
			@Param("remarks") String remarks
	);

	String findSumDepositHistoryFiltered(Integer franchiseId, String type, LocalDate startDate,
			LocalDate endDate);
}
