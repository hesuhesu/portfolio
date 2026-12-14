package com.hanahearing.customer.mapper;

import com.hanahearing.customer.dto.ChargeListReq;
import com.hanahearing.customer.dto.ChargeRes;
import com.hanahearing.customer.dto.CustomerListRes;
import com.hanahearing.customer.dto.CustomerRegisterRequest;
import com.hanahearing.customer.dto.CustomerRegisterRequest.PhoneNumber;
import com.hanahearing.customer.dto.DuplicateCustomerRes;
import com.hanahearing.customer.dto.SearchCustomerReq;
import com.hanahearing.customer.dto.memo.CreateMemoReq;
import com.hanahearing.customer.dto.memo.CustomMiddleMemoData;
import com.hanahearing.customer.dto.memo.DeleteMemoReq;
import com.hanahearing.customer.dto.memo.GetMemosReq;
import com.hanahearing.customer.dto.memo.Memo;
import com.hanahearing.customer.dto.memo.PatchMemoReq;
import com.hanahearing.domain.Customer;
import com.hanahearing.domain.CustomerAddress;
import com.hanahearing.domain.CustomerExtraInfo;
import com.hanahearing.domain.CustomerFile;
import com.hanahearing.domain.CustomerHearingAid;
import com.hanahearing.domain.CustomerPhoneNumber;
import com.hanahearing.domain.CustomerTermsAgreement;
import com.hanahearing.domain.User;
import com.hanahearing.mainpage.dto.request.GetMainPageMemoReq;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;


@Mapper
public interface CustomerMapper {

//	고객


	List<CustomerListRes> getCustomerList(SearchCustomerReq req);

	int getCustomerListCount(SearchCustomerReq req);

	void insertCustomer(CustomerRegisterRequest request);

	void updateCustomer(CustomerRegisterRequest request);

	Customer selectCustomerById(@Param("customerId") Long customerId);

	void deleteCustomer(@Param("customerId") Long customerId);

	List<DuplicateCustomerRes> selectDuplicateCustomers(String name, List<PhoneNumber> phoneList,
			Integer franchiseId);

	List<DuplicateCustomerRes> selectDuplicateCustomersByNameOnly(String name, Integer franchiseId);

// 첨부파일

	List<CustomerFile> selectCustomerFilesByType(@Param("customerId") Long customerId,
			@Param("fileType") String fileType);

	CustomerFile selectCustomerFileByType(@Param("customerId") Long customerId,
			@Param("fileType") String fileType);

	CustomerFile selectCustomerFileById(@Param("customerFileId") Long customerFileId);

	void createCustomerFiles(List<CustomerFile> fileList);

	void createCustomerFile(CustomerFile file);

	void deleteCustomerFilesByType(@Param("customerId") Long customerId,
			@Param("fileType") String fileType);

	void deleteCustomerFileById(@Param("customerFileId") Long customerFileId);

	// 고객 분류(type) : 1 - 구매, 2 - 미구매, 3 - 체험착용
	void updateCustomerType(@Param("customerId") Long customerId,
			@Param("type") String type);

	// 연락처


	List<CustomerPhoneNumber> selectCustomerPhoneNumberList(@Param("customerId") Long customerId);

	List<CustomerPhoneNumber> selectCustomerPhoneNumberListByPhoneNumber(String phoneNumber,
			Integer franchiseId);

	CustomerPhoneNumber selectCustomerPhoneNumberById(Long customerPhoneNumberId);

	void insertCustomerPhoneNumber(@Param("customerId") Long customerId,
			@Param("phoneNumber") CustomerRegisterRequest.PhoneNumber phoneNumber);

	List<Long> selectPhoneNumberIdsByCustomerId(Long customerId);

	void deletePhoneNumbersByIds(@Param("idList") List<Long> idList);

	void upsertCustomerPhoneNumber(@Param("customerId") Long customerId,
			@Param("phoneNumber") CustomerRegisterRequest.PhoneNumber phoneNumber);

	void clearDefaultPhoneFlag(@Param("customerId") Long customerId);

	// 주소

	List<CustomerAddress> selectCustomerAddressList(@Param("customerId") Long customerId);

	void insertCustomerAddress(@Param("customerId") Long customerId,
			@Param("address") CustomerRegisterRequest.Address address);

	List<Long> selectAddressIdsByCustomerId(Long customerId);

	void deleteAddressesByIds(@Param("idList") List<Long> idList);

	void upsertCustomerAddress(@Param("customerId") Long customerId,
			@Param("address") CustomerRegisterRequest.Address address);

	// 보청기

	List<CustomerHearingAid> selectCustomerHearingAidList(@Param("customerId") Long customerId);

	CustomerHearingAid selectCustomerHearingAid(
			@Param("customerHearingAidId") Long customerHearingAidId);

	Long insertCustomerHearingAid(@Param("customerId") Long customerId,
			@Param("hearingAid") CustomerRegisterRequest.HearingAid hearingAid);

	void insertIndCustomerHearingAid(CustomerHearingAid customerHearingAid);

	List<Long> selectHearingAidIdsByCustomerId(Long customerId);

	void deleteHearingAidsByIds(@Param("idList") List<Long> idList);

	void deleteHearingAidsById(Long id);

	Long deleteHearingAidsBySaleDetailId(Long saleDetailId);

	Long deleteHearingAidsByExperienceId(Long experienceId);

	void upsertCustomerHearingAid(@Param("customerId") Long customerId,
			@Param("hearingAid") CustomerRegisterRequest.HearingAid hearingAid);

	void updateCustomerHearingAid(CustomerHearingAid customerHearingAid);

	/**
	 * 체험 상세에서 inventory_id 후보 목록 (experience_id + product_id + side 일치). 2건 이상이면 동기화 대상이 모호하므로 서비스에서
	 * 스킵한다.
	 */
	List<Long> selectInventoryIdsByExperienceProductSide(@Param("experienceId") Long experienceId,
			@Param("productId") Long productId,
			@Param("side") String side);

//	기타사항

	List<CustomerExtraInfo> selectExtraInfoList(@Param("customerId") Long customerId);

	void insertExtraInfo(@Param("customerId") Long customerId,
			@Param("extraInfo") CustomerRegisterRequest.ExtraInfo info);

	void upsertExtraInfo(@Param("customerId") Long customerId,
			@Param("extraInfo") CustomerRegisterRequest.ExtraInfo info);

	List<Long> selectExtraInfoIdsByCustomerId(@Param("customerId") Long customerId);

	void deleteExtraInfoByIds(@Param("idList") List<Long> idList);

//	담당자

	ChargeRes getFranchiseOwner(int franchiseId);

	List<ChargeRes> getChargeList(ChargeListReq req);

	int getChargeListCount(ChargeListReq req);

//	개인정보동의

	void upsertCustomerTermsAgreement(CustomerTermsAgreement customerTermsAgreement);

	CustomerTermsAgreement getCustomerTermsAgreement(@Param("customerId") Long customerId);

	/** 선택동의(optional1/2)만 갱신 — require/agree_type/agreed_at 미변경 */
	int updateCustomerTermsAgreementOptional(CustomerTermsAgreement customerTermsAgreement);


	Long checkSaleByCustomerId(Long customerId);

	Long checkExperienceByCustomerId(Long customerId);

	List<CustomerHearingAid> selectExperienceCustomerHearingAid(Long customerId);

	List<Customer> selectCustomerTodayBirth();

	void insertMemo(@Param("user") User user, @Param("customerId") Long customerId,
			@Param("req") CreateMemoReq req);

	Memo selectMemo(Long memoId);

	List<CustomMiddleMemoData> getMemosForCustomMiddleService(@Param("req") GetMemosReq req);

	List<Memo> getMainPageMemoList(@Param("req") GetMainPageMemoReq req);

	Memo getMainPageMemoDetail(@Param("req") Long memoId);

	void updateMemoIsCheck(@Param("req") Long memoId);

	void updateMemoUncheck(@Param("req") Long memoId);

	void updateMemo(@Param("user") User user, @Param("req") PatchMemoReq req);

	void deleteMemo(@Param("req") DeleteMemoReq req);

	Long getCustomerAppPointBalanceByAppCodeId(@Param("appCodeId") Long appCodeId);

	void insertMemoForCopy(@Param("customerId") Long customerId,
			@Param("franchiseId") Integer franchiseId,
			@Param("userId") Long userId,
			@Param("date") java.time.LocalDate date,
			@Param("memo") String memo);
}
