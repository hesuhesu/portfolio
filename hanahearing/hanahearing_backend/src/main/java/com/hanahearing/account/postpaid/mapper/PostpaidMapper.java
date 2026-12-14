package com.hanahearing.account.postpaid.mapper;

import com.hanahearing.account.postpaid.dto.request.SearchPostPaidReq;
import com.hanahearing.account.postpaid.dto.response.PostpaidDetailData;
import com.hanahearing.account.postpaid.dto.response.PostpaidListData;
import com.hanahearing.account.postpaid.dto.response.SearchPostPaidData;
import com.hanahearing.domain.PaymentCancelFailLog;
import com.hanahearing.domain.Postpaid;
import com.hanahearing.domain.PostpaidPaymentInicis;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface PostpaidMapper {

	// 후입금 검색
	List<SearchPostPaidData> getPostPaidList(SearchPostPaidReq req);

	int getPostPaidListCount(SearchPostPaidReq req);

	int getPostPaidListAmount(SearchPostPaidReq req);


	// 가맹점별 미수금 조회
	Long getUnpaidAmountByFranchise(@Param("franchiseId") Integer franchiseId);


	boolean existsOverdueUnpaidByFranchise(@Param("franchiseId") int franchiseId,
			@Param("months") int months);


	void insertPostpaidRequest(Postpaid postpaid);

	void updatePostpaidStatus(@Param("postpaidId") Long postpaidId,
			@Param("paidMethod") String paidMethod);

	void updatePostpaidStatusCompleted(@Param("postpaidId") Long postpaidId);

	List<PostpaidListData> findPostpaidList(@Param("franchiseId") Integer franchiseId,
			@Param("isPaid") Boolean isPaid,
			@Param("startDate") LocalDate startDate,
			@Param("endDate") LocalDate endDate,
			@Param("size") int size,
			@Param("offset") int offset);

	PostpaidListData findPostpaidById(@Param("postpaidId") Long postpaidId);

	Long countPostpaidList(@Param("franchiseId") Integer franchiseId,
			@Param("isPaid") Boolean isPaid,
			@Param("startDate") LocalDate startDate,
			@Param("endDate") LocalDate endDate);

	Integer countUnpaidBetween(
			@Param("franchiseId") Integer franchiseId,
			@Param("fromDate") LocalDate fromDate,
			@Param("toDate") LocalDate toDate
	);

	// 미수금 내역 상세 정보
	PostpaidDetailData findPostpaidDetail(@Param("postpaidId") Long postpaidId);

	Integer checkRepairExist(@Param("repairId") Long repairId);

	// 가맹점의 전체 미수금 조회
	Long findUnpaidAmount(@Param("franchiseId") Integer franchiseId);


	// 이니시스 결제
	void createPostpaidPaymentInicis(PostpaidPaymentInicis postpaidPaymentInicis);

	void createPaymentCancelFailLog(PaymentCancelFailLog paymentCancelFailLog);

	PostpaidPaymentInicis getPostpaidPaymentInicisByPostpaidId(Integer postpaidId);

	Long checkPostpaid(@Param("franchiseId") Integer franchiseId);

}
