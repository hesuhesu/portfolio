package com.hanahearing.franchise.mapper;

import com.hanahearing.board.dto.model.FranchiseConfirmationData;
import com.hanahearing.domain.BankCode;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.FranchiseAligoInfo;
import com.hanahearing.domain.FranchiseBarobill;
import com.hanahearing.domain.FranchiseSttKey;
import com.hanahearing.domain.TransactionStatementBasic;
import com.hanahearing.domain.UserFranchise;
import com.hanahearing.franchise.dto.AllUserListByFranchiseRes;
import com.hanahearing.franchise.dto.FranchiseContractInfo;
import com.hanahearing.franchise.dto.FranchisePointCashExchangeInfo;
import com.hanahearing.franchise.dto.FranchisePointCashExchangeSearchReq;
import com.hanahearing.franchise.dto.FranchiseListRes;
import com.hanahearing.franchise.dto.FranchiseUserReq;
import com.hanahearing.franchise.dto.FranchiseUserRes;
import com.hanahearing.franchise.dto.SmsTemplateUpsert;
import com.hanahearing.franchise.dto.UpdateFranchiseUserMainReq;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;


@Mapper
public interface FranchiseMapper {

//	select


	//	가맹점 상세
	Franchise getFranchiseDetail(int franchiseId);

	//	전화번호로 가맹점 조회
	Franchise selectFranchiseByTel(@Param("tel") String tel);

	//	가맹점 id로 소속 유저 조회
	List<FranchiseUserRes> getUserByFranchiseId(FranchiseUserReq req);

	int getUserByFranchiseIdCount(FranchiseUserReq req);

	//	 유저 id로 유저의 가맹점들 조회
	List<UserFranchise> getUserFranchise(int userId);

	//	 가맹점 전체 list
	List<FranchiseListRes> getAllFranchiseList(Boolean showDisabled);

	//	공지사항용 - 모든 활성 가맹점 조회 (franchise 기준, 공지 확인/미확인 분류용)
	List<FranchiseConfirmationData> findAllActiveFranchises(@Param("targetBrand") String targetBrand);

	//	가맹점 계약일 조회
	List<FranchiseContractInfo> getFranchiseContractDate();

	int getFranchiseContractDateCount();

	/** 포인트 환전 신청 목록 — mo_point_cash_exchange + mo_app_code + customer + franchise */
	List<FranchisePointCashExchangeInfo> getPointCashExchangeList(
			FranchisePointCashExchangeSearchReq req);

	int getPointCashExchangeListCount(FranchisePointCashExchangeSearchReq req);

	//	가맹점 id로 유저 selectbox or modal
	List<AllUserListByFranchiseRes> getAllUserByFranchiseId(int franchiseId);

	List<AllUserListByFranchiseRes> getAllUser();

	// 가맹점 계좌번호 중복체크
	boolean existsFranchiseBank(@Param("franchiseBank") String franchiseBank,
			@Param("excludeFranchiseId") Integer excludeFranchiseId);

	boolean existsUserFranchise9999(int userId);

	List<UserFranchise> getAllFranchiseListFor9999();

	//	insert

	//	가맹점 정보 저장(입력/수정)
	void insertFranchise(Franchise franchise);

	void saveFranchiseBarobillData(FranchiseBarobill franchiseBarobill);

	/** 기존 franchise_barobill 1건의 바로빌 필드를 새 가맹점에 복사 INSERT */
	void insertFranchiseBarobillFromFirst(@Param("franchiseId") int franchiseId);

//	update

	//	가맹점 수정
	void updateFranchise(Franchise franchise);

	//	유저 정보 수정
	void updateUser(FranchiseUserRes req);

	//	유저의 가맹점 정보 저장(입력/수정)
	void saveUserFranchise(UserFranchise userFranchise);

	void deleteUserFranchiseByUserId(int userId);

//	delete

//	가맹점 삭제

	void updateFranchiseStatus(int franchiseId, boolean isDeleted);

	//	유저 활성/비활성
	void deleteUser(int userId, boolean isDeleted);


	BankCode getFranchiseBankCode(int franchiseId);

	List<BankCode> getBankCodeList();


	//	본사 명세서 정보 수정
	int updateTransactionStatementBasic(TransactionStatementBasic transactionStatementBasic);

	//	가맹점 알리고 정보
	void upsertFranchiseAligoInfo(FranchiseAligoInfo franchiseAligoInfo);

	FranchiseAligoInfo getFranchiseAligoInfo(Long franchiseId);

	/** 가맹점 STT/LLM API 키 upsert */
	void upsertFranchiseSttKey(FranchiseSttKey franchiseSttKey);

	FranchiseSttKey getFranchiseSttKey(Long franchiseId);

	//		가맹점 SMS 문구
	void upsertTemplates(List<SmsTemplateUpsert> list);

	Integer updateUserMain(UpdateFranchiseUserMainReq req);

	Integer updateUserMainExclude(UpdateFranchiseUserMainReq req);
}
