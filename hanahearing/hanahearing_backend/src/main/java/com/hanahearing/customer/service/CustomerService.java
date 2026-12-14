package com.hanahearing.customer.service;


import static com.hanahearing.filemanagement.manager.CommonFileManager.deleteFile;
import static com.hanahearing.filemanagement.manager.CommonFileManager.getFileUrl;
import static com.hanahearing.filemanagement.manager.CommonFileManager.saveFile;

import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.common.valid.UserFranchiseAccess;
import com.hanahearing.consultation.dto.model.ConsultationCardData;
import com.hanahearing.consultation.dto.request.InsertConsultationReq;
import com.hanahearing.consultation.mapper.ConsultationMapper;
import com.hanahearing.customer.dto.ChargeListReq;
import com.hanahearing.customer.dto.ChargeListRes;
import com.hanahearing.customer.dto.ChargeRes;
import com.hanahearing.customer.dto.CopyCustomerReq;
import com.hanahearing.customer.dto.CustomerListRes;
import com.hanahearing.customer.dto.CustomerRegisterRequest;
import com.hanahearing.customer.dto.CustomerRegisterRequest.Address;
import com.hanahearing.customer.dto.CustomerRegisterRequest.HearingAid;
import com.hanahearing.customer.dto.CustomerRegisterRequest.PhoneNumber;
import com.hanahearing.customer.dto.CustomerRes;
import com.hanahearing.customer.dto.DuplicateCustomerRes;
import com.hanahearing.customer.dto.SearchCustomerReq;
import com.hanahearing.customer.dto.SearchCustomerRes;
import com.hanahearing.customer.dto.UpdateCustomerTypeEnum;
import com.hanahearing.customer.dto.memo.CreateMemoReq;
import com.hanahearing.customer.dto.memo.CustomMiddleMemoData;
import com.hanahearing.customer.dto.memo.DeleteMemoReq;
import com.hanahearing.customer.dto.memo.GetMemosReq;
import com.hanahearing.customer.dto.memo.Memo;
import com.hanahearing.customer.dto.memo.PatchMemoReq;
import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.customer.mobileappcode.service.CustomerMoAppCodeService;
import com.hanahearing.domain.Audiogram;
import com.hanahearing.domain.Customer;
import com.hanahearing.domain.CustomerAddress;
import com.hanahearing.domain.CustomerExtraInfo;
import com.hanahearing.domain.CustomerFile;
import com.hanahearing.domain.CustomerHearingAid;
import com.hanahearing.domain.CustomerPhoneNumber;
import com.hanahearing.domain.CustomerTermsAgreement;
import com.hanahearing.domain.Inventory;
import com.hanahearing.domain.User;
import com.hanahearing.domain.UserFranchise;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.DeleteFileException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.experience.dto.model.ExperienceAcceptanceData;
import com.hanahearing.experience.dto.model.ExperienceDetailData;
import com.hanahearing.experience.dto.model.ExperienceDetailItemData;
import com.hanahearing.experience.mapper.ExperienceMapper;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.franchise.service.FranchiseService;
import com.hanahearing.inventory.mapper.InventoryMapper;
import com.hanahearing.product.dto.ProductDetailData;
import com.hanahearing.product.dto.ProductFileData;
import com.hanahearing.product.dto.response.ProductDetailResponse;
import com.hanahearing.product.mapper.ProductMapper;
import com.hanahearing.sale.dto.model.SaleDetailItemData;
import com.hanahearing.sale.mapper.SaleMapper;
import java.io.IOException;
import java.io.OutputStream;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.exception.ExceptionUtils;
import org.apache.poi.ss.usermodel.CellStyle;
import org.postgresql.util.PSQLException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
@Slf4j
public class CustomerService {

	private final CustomerMapper customerMapper;
	private final ProductMapper productMapper;
	private final FranchiseMapper franchiseMapper;
	private final InventoryMapper inventoryMapper;
	private final SaleMapper saleMapper;
	private final FranchiseService franchiseService;
	private final ExperienceMapper experienceMapper;
	private final CustomerMoAppCodeService customerMoAppCodeService;

	private final CustomerAudiogramService customerAudiogramService;
	private final ConsultationMapper consultationMapper;

	public CustomerRes getCustomerDetail(Long customerId) {

		CustomerRes customerRes = new CustomerRes();
		Customer customerInfo = customerMapper.selectCustomerById(customerId);

		if (customerInfo == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY); // or custom 예외
		}

		CustomerTermsAgreement customerTermsAgreement =
				customerMapper.getCustomerTermsAgreement(customerId);

		if (customerTermsAgreement != null) {

			customerRes.setCustomerTermsAgreement(customerTermsAgreement);
		}

		customerRes.setMoAppCode(customerMoAppCodeService.findByCustomerId(customerId));

		Long appPoint = null;
		if (customerRes.getMoAppCode() != null && customerRes.getMoAppCode().getAppCodeId() != null) {
			appPoint = customerMapper.getCustomerAppPointBalanceByAppCodeId(customerRes.getMoAppCode().getAppCodeId());
		}
		customerInfo.setAppPoint(appPoint);

		customerRes.setCustomerInfo(customerInfo);
		customerRes.setCustomerPhoneNumberList(
				customerMapper.selectCustomerPhoneNumberList(customerId));
		customerRes.setCustomerAddressList(customerMapper.selectCustomerAddressList(customerId));
		List<CustomerHearingAid> hearingAidList = customerMapper.selectCustomerHearingAidList(
				customerId);

		for (CustomerHearingAid aid : hearingAidList) {
			if (aid.getProductId() != null) {

				Long productId = aid.getProductId();

				ProductDetailData productDetailData = productMapper.findProductInfoByProductId(productId);
				if (productDetailData == null) {
					throw new CommonException(ExceptionCode.PRODUCT_DETAIL_FAILED);
				}

				productDetailData.setHearingAidOutputName(
						productMapper.findOutput(productDetailData.getHearingAidOutput()));

				// CustomerHearingAid(판매/보증) 값은 customer_hearing_aid 조회에서 채워지므로,
				// 프론트가 기대하는 productDetailData 내부에도 동일한 값을 넣어준다.
				productDetailData.setSaleDate(aid.getSaleDate());
				productDetailData.setSalePrice(aid.getSalePrice());
				productDetailData.setWarrantyPeriod(aid.getWarrantyPeriod());

				List<ProductFileData> allFiles = productMapper.findProductFilesByProductId(productId);

				Map<String, List<ProductFileData>> groupedFiles = allFiles.stream()
						.collect(Collectors.groupingBy(f -> f.getFileType().toUpperCase())); // 대소문자 구분 제거

				ProductDetailResponse productRes = ProductDetailResponse.builder()
						.productDetailData(productDetailData)
						.filesByType(groupedFiles)
						.build();
				aid.setProductDetailData(productRes);
			}
		}

		// 파일들 조회 및 set
		CustomerFile profilePhoto = customerMapper.selectCustomerFileByType(customerId, "1");
		if (profilePhoto != null) {
			customerRes.setCustomerProfilePhoto(profilePhoto);
		}

		CustomerFile audioGram = customerMapper.selectCustomerFileByType(customerId, "2");
		if (audioGram != null) {
			customerRes.setAudioGramFile(audioGram);
		}

		// 개인정보 동의 서명 (file_type=6) — 동의서 미리보기용
		CustomerFile signFile = customerMapper.selectCustomerFileByType(customerId, "6");
		if (signFile != null) {
			customerRes.setCustomerSignFile(signFile);
		}

		List<CustomerFile> leftEarPhotos = customerMapper.selectCustomerFilesByType(customerId, "3");
		if (leftEarPhotos != null && !leftEarPhotos.isEmpty()) {
			customerRes.setLeftEarPhotoFile(leftEarPhotos);
		}

		List<CustomerFile> rightEarPhotos = customerMapper.selectCustomerFilesByType(customerId, "4");
		if (rightEarPhotos != null && !rightEarPhotos.isEmpty()) {
			customerRes.setRightEarPhotoFile(rightEarPhotos);
		}

		List<CustomerFile> photoFiles = customerMapper.selectCustomerFilesByType(customerId, "5");
		if (photoFiles != null && !photoFiles.isEmpty()) {
			customerRes.setPhotoFile(photoFiles);
		}
		customerRes.setCustomerHearingAidList(hearingAidList);
		customerRes.setCustomerExtraInfoList(customerMapper.selectExtraInfoList(customerId));

		// 체험착용 보청기 조회
		List<CustomerHearingAid> customerExperienceHearingAidList =
				customerMapper.selectExperienceCustomerHearingAid(
						customerId);

		customerExperienceHearingAidList.forEach(customerExperienceHearingAid -> {
			if (customerExperienceHearingAid.getProductId() != null) {
				Long productId = customerExperienceHearingAid.getProductId();

				ProductDetailData productDetailData = productMapper.findProductInfoByProductId(productId);
				if (productDetailData == null) {
					throw new CommonException(ExceptionCode.PRODUCT_DETAIL_FAILED);
				}

				productDetailData.setHearingAidOutputName(
						productMapper.findOutput(productDetailData.getHearingAidOutput()));

				List<ProductFileData> allFiles = productMapper.findProductFilesByProductId(productId);

				Map<String, List<ProductFileData>> groupedFiles = allFiles.stream()
						.collect(Collectors.groupingBy(f -> f.getFileType().toUpperCase())); // 대소문자 구분 제거

				ProductDetailResponse productRes = ProductDetailResponse.builder()
						.productDetailData(productDetailData)
						.filesByType(groupedFiles)
						.build();
				customerExperienceHearingAid.setProductDetailData(productRes);
			}
		});
		customerRes.setCustomerExperienceHearingAidList(customerExperienceHearingAidList);

		return customerRes;
	}

	public List<CustomerHearingAid> getCustomerHearingAidList(Long customerId) {
		return customerMapper.selectCustomerHearingAidList(
				customerId);
	}

	public CustomerHearingAid getCustomerHearingAid(Long customerHearingAidId) {
		return customerMapper.selectCustomerHearingAid(customerHearingAidId);
	}


	@Transactional
	public Long createCustomer(CustomerRegisterRequest request) {

		// 별칭만 있고 이름이 없는 경우, 이름을 별칭으로 채운다 (중복 검사·저장·문자 발송 기준)
		if ((request.getName() == null || request.getName().isBlank())
				&& request.getAlias() != null && !request.getAlias().isBlank()) {
			request.setName(request.getAlias());
		}

		List<CustomerRegisterRequest.PhoneNumber> phoneList = request.getCustomerPhoneNumberList();

		Integer franchiseId = request.getFranchiseId();

		boolean duplicateCheck = request.isDuplicateCheck();

		// ✅ Step 0: 중복 고객 검사 (이름 + 연락처 기준)
		if (!Boolean.TRUE.equals(request.getForceInsert())) {

			if (phoneList == null || phoneList.isEmpty()) {
				// 연락처 없이 중복 검사 → 이름만 비교
				List<DuplicateCustomerRes> duplicates = customerMapper.selectDuplicateCustomersByNameOnly(
						request.getName(), franchiseId);
				if (!duplicates.isEmpty()) {
					throw new CommonException(ExceptionCode.DUPLICATE_CUSTOMER_EXISTS, duplicates);
				}
			} else {
				List<DuplicateCustomerRes> duplicates =
						customerMapper.selectDuplicateCustomers(request.getName(), phoneList, franchiseId);
				if (!duplicates.isEmpty()) {
					throw new CommonException(ExceptionCode.DUPLICATE_CUSTOMER_EXISTS, duplicates);
				}
			}

		}
		try {
			// 1. 고객 정보 저장
			if(request.isFromCustomerExcelUploadFlag()) {
				request.setAlias(request.getName());
			}

			customerMapper.insertCustomer(request);
			Long customerId = request.getCustomerId();

			// 2. 연락처 저장
			if (phoneList != null) {
				// 하이픈 제거
				normalizePhoneNumbers(phoneList);

				if (duplicateCheck) {
					validateDuplicatePhoneNumbers(phoneList);
				}

				for (CustomerRegisterRequest.PhoneNumber phone : request.getCustomerPhoneNumberList()) {
					customerMapper.insertCustomerPhoneNumber(customerId, phone);
				}
			}

			// 3. 주소 저장
			if (request.getCustomerAddressList() != null) {
				for (CustomerRegisterRequest.Address address : request.getCustomerAddressList()) {
					customerMapper.insertCustomerAddress(customerId, address);
				}
			}

			// 4. 보청기 정보 저장
			if (request.getCustomerHearingAidList() != null) {
				for (CustomerRegisterRequest.HearingAid hearingAid : request.getCustomerHearingAidList()) {
					customerMapper.insertCustomerHearingAid(customerId, hearingAid);
				}
			}

			// 5. 기타 정보 저장
			if (request.getCustomerExtraInfoList() != null) {
				for (CustomerRegisterRequest.ExtraInfo extraInfo : request.getCustomerExtraInfoList()) {
					customerMapper.insertExtraInfo(customerId, extraInfo);
				}
			}

			return customerId;
		} catch (DataIntegrityViolationException e) {
			Throwable r = ExceptionUtils.getRootCause(e);
			if (r instanceof PSQLException ps && "23505".equals(ps.getSQLState())) { // unique_violation
				throw new CommonException("DUP_CUSTOMER", "이미 등록된 고객(고유키)입니다.");
			}
			throw new CommonException("DB_CONSTRAINT", "DB 제약 조건 위반: " + shorten(e.getMessage()));
		}
	}

	private String shorten(String msg) {
		return (msg != null && msg.length() > 200) ? msg.substring(0, 200) + "..." : msg;
	}

	@Transactional
	public void updateCustomer(Long customerId, CustomerRegisterRequest request) {
		request.setCustomerId(customerId);

		customerMapper.updateCustomer(request);

		// ===== 체험 동의정보 업데이트용
		LocalDate birth = request.getBirth() != null
				? request.getBirth().toInstant()
					.atZone(ZoneId.systemDefault())
					.toLocalDate()
				: null;

		ExperienceAcceptanceData experienceAcceptanceData = ExperienceAcceptanceData.builder()
				.customerId(customerId)
				.name(request.getName())
				.gender(request.getGender())
				.birth(birth)
				.build();
		// ===== 체험 동의정보 업데이트용

		List<PhoneNumber> phoneList = request.getCustomerPhoneNumberList();

		// 연락처
		if (phoneList != null) {

			normalizePhoneNumbers(phoneList); // 하이픈 제거
			validateDuplicatePhoneNumbers(phoneList); // 중복 검사 추가

			List<Long> existingPhoneIds = customerMapper.selectPhoneNumberIdsByCustomerId(customerId);
			List<Long> requestPhoneIds = phoneList.stream()
					.map(CustomerRegisterRequest.PhoneNumber::getCustomerPhoneNumberId)
					.filter(Objects::nonNull)
					.collect(Collectors.toList());

			List<Long> toDeletePhones = existingPhoneIds.stream()
					.filter(id -> !requestPhoneIds.contains(id))
					.collect(Collectors.toList());

			if (!toDeletePhones.isEmpty()) {
				customerMapper.deletePhoneNumbersByIds(toDeletePhones);
			}

			long defaultCount = phoneList.stream()
					.filter(p -> Boolean.TRUE.equals(p.getDefaultFlag()))
					.count();

			if (defaultCount > 1) {
				throw new CommonException(ExceptionCode.DUPLICATE_DEFAULT_NUMBER);
			}

			customerMapper.clearDefaultPhoneFlag(customerId);

			for (var phone : phoneList) {
				customerMapper.upsertCustomerPhoneNumber(customerId, phone);
			}

			PhoneNumber defaultPhoneNumber =
					phoneList.stream().filter(PhoneNumber::getDefaultFlag).findAny().orElse(null);
			if (Objects.nonNull(defaultPhoneNumber)) {
				experienceAcceptanceData.setUserTel(defaultPhoneNumber.getNumber());
			}

			PhoneNumber familyPhoneNumber =
					phoneList.stream().filter(x -> !x.getDefaultFlag()).findFirst().orElse(null);
			if (Objects.nonNull(familyPhoneNumber)) {
				experienceAcceptanceData.setFamilyTel(familyPhoneNumber.getNumber());
				experienceAcceptanceData.setFamilyType(familyPhoneNumber.getPhoneType());
			}
		}

		// 주소
		if (request.getCustomerAddressList() != null) {
			List<Long> existingAddressIds = customerMapper.selectAddressIdsByCustomerId(customerId);
			List<Long> requestAddressIds = request.getCustomerAddressList().stream()
					.map(CustomerRegisterRequest.Address::getCustomerAddressId)
					.filter(Objects::nonNull)
					.collect(Collectors.toList());

			List<Long> toDeleteAddresses = existingAddressIds.stream()
					.filter(id -> !requestAddressIds.contains(id))
					.collect(Collectors.toList());

			if (!toDeleteAddresses.isEmpty()) {
				customerMapper.deleteAddressesByIds(toDeleteAddresses);
			}
			for (var address : request.getCustomerAddressList()) {
				customerMapper.upsertCustomerAddress(customerId, address);
			}

			Address defaultAddress =
					request.getCustomerAddressList().stream().filter(Address::getDefaultFlag).findAny()
							.orElse(null);
			if (Objects.nonNull(defaultAddress)) {
				experienceAcceptanceData.setAddress(defaultAddress.getAddress());
			}
		}

		if (request.getCustomerHearingAidList() != null) {
			// 보청기
			List<Long> existingAidIds = customerMapper.selectHearingAidIdsByCustomerId(customerId);
			List<Long> requestAidIds = request.getCustomerHearingAidList().stream()
					.map(CustomerRegisterRequest.HearingAid::getCustomerHearingAidId)
					.filter(Objects::nonNull)
					.collect(Collectors.toList());

			List<Long> toDeleteAids = existingAidIds.stream()
					.filter(id -> !requestAidIds.contains(id))
					.collect(Collectors.toList());

			if (!toDeleteAids.isEmpty()) {
				customerMapper.deleteHearingAidsByIds(toDeleteAids);
			}
			for (var aid : request.getCustomerHearingAidList()) {
				customerMapper.upsertCustomerHearingAid(customerId, aid);
			}
		}

		// 기타사항
		if (request.getCustomerExtraInfoList() != null) {
			List<Long> extraIds = customerMapper.selectExtraInfoIdsByCustomerId(customerId);
			List<Long> requestExtraIds = request.getCustomerExtraInfoList().stream()
					.map(CustomerRegisterRequest.ExtraInfo::getCustomerExtraInfoId)
					.filter(Objects::nonNull)
					.collect(Collectors.toList());

			List<Long> toDeleteExtras = extraIds.stream()
					.filter(id -> !requestExtraIds.contains(id))
					.collect(Collectors.toList());

			if (!toDeleteExtras.isEmpty()) {
				customerMapper.deleteExtraInfoByIds(toDeleteExtras);
			}
			for (var aid : request.getCustomerExtraInfoList()) {
				customerMapper.upsertExtraInfo(customerId, aid);
			}
		}

		experienceMapper.updateExperienceAcceptancePartial(experienceAcceptanceData);
	}

	@Transactional
	public void deleteCustomerProfileImage(Long customerId) {

		List<CustomerFile> oldFiles = customerMapper.selectCustomerFilesByType(customerId, "1");

		if (oldFiles != null) {

			// 프로필 파일 모두 삭제 (file_type = '1')
			customerMapper.deleteCustomerFilesByType(customerId, "1");

			for (CustomerFile oldFile : oldFiles) {
				try {
					deleteFile(
							oldFile.getFileKey(),
							oldFile.getFileOrgname(),
							oldFile.getFileUrl()
					);
				} catch (DeleteFileException e) {
					log.warn("기존 파일 삭제 실패 (무시됨): {}", oldFile.getFileOrgname(), e);
				}
			}
		}

	}


	@Transactional
	public void updateCustomerProfileImage(Long customerId, MultipartFile file) {

		if (customerMapper.selectCustomerById(customerId) == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		if (file == null || file.isEmpty()) {
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}

		List<CustomerFile> oldFiles = customerMapper.selectCustomerFilesByType(customerId, "1");

		if (oldFiles != null) {

			// 기존 프로필 파일 모두 삭제 (file_type = '1')
			customerMapper.deleteCustomerFilesByType(customerId, "1");

			for (CustomerFile oldFile : oldFiles) {
				try {
					deleteFile(
							oldFile.getFileKey(),
							oldFile.getFileOrgname(),
							oldFile.getFileUrl()
					);
				} catch (DeleteFileException e) {
					log.warn("기존 파일 삭제 실패 (무시됨): {}", oldFile.getFileOrgname(), e);
				}
			}
		}

		String key = UUID.randomUUID().toString();
		String fileUrl = getFileUrl("customer", customerId);
		saveFile(key, file, fileUrl);

		CustomerFile newFile = new CustomerFile(customerId, key, fileUrl, file.getOriginalFilename(),
				"1");
		customerMapper.createCustomerFile(newFile);
	}


	@Transactional
	public void updateCustomerSignImage(
			Long customerId,
			MultipartFile file,
			String requireAgree,
			String optional1Agree,
			String optional2Agree) {

		if (customerMapper.selectCustomerById(customerId) == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		if (file == null || file.isEmpty()) {
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}

		List<CustomerFile> oldFiles = customerMapper.selectCustomerFilesByType(customerId, "6");

		if (oldFiles != null) {

			// 기존 프로필 파일 모두 삭제 (file_type = '1')
			customerMapper.deleteCustomerFilesByType(customerId, "6");

			for (CustomerFile oldFile : oldFiles) {
				deleteFile(
						oldFile.getFileKey(),
						oldFile.getFileOrgname(),
						oldFile.getFileUrl()
				);
			}
		}

		String key = UUID.randomUUID().toString();
		String fileUrl = getFileUrl("customer", customerId);
		saveFile(key, file, fileUrl);

		CustomerFile newFile = new CustomerFile(customerId, key, fileUrl, file.getOriginalFilename(),
				"6");

		CustomerTermsAgreement customerTermsAgreement = new CustomerTermsAgreement();

		customerTermsAgreement.setCustomerId(customerId);
		customerTermsAgreement.setAgreeType("1");
		customerTermsAgreement.setRequireAgree(normalizeYn(requireAgree, "Y"));
		customerTermsAgreement.setOptional1Agree(normalizeYn(optional1Agree, "N"));
		customerTermsAgreement.setOptional2Agree(normalizeYn(optional2Agree, "N"));

		customerMapper.upsertCustomerTermsAgreement(customerTermsAgreement);

		customerMapper.createCustomerFile(newFile);


	}

	/** 동의 플래그 Y/N 정규화 */
	private String normalizeYn(String value, String defaultValue) {
		if (value == null || value.isBlank()) {
			return defaultValue;
		}
		String normalized = value.trim().toUpperCase();
		if ("Y".equals(normalized) || "N".equals(normalized)) {
			return normalized;
		}
		if ("AGREE".equals(normalized) || "TRUE".equals(normalized) || "1".equals(normalized)) {
			return "Y";
		}
		if ("DISAGREE".equals(normalized) || "FALSE".equals(normalized) || "0".equals(normalized)) {
			return "N";
		}
		return defaultValue;
	}

	public void createCustomerTermsAgreement(Long customerId) {

		CustomerTermsAgreement customerTermsAgreement = new CustomerTermsAgreement();

		customerTermsAgreement.setCustomerId(customerId);
		customerTermsAgreement.setAgreeType("2");

		customerMapper.upsertCustomerTermsAgreement(customerTermsAgreement);

	}

	/** 선택동의(optional1/2)만 수정 — 기존 서명·필수동의·동의일시 유지 */
	@Transactional
	public void updateCustomerTermsOptional(
			Long customerId,
			String optional1Agree,
			String optional2Agree) {

		if (customerMapper.selectCustomerById(customerId) == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		if (customerMapper.getCustomerTermsAgreement(customerId) == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		CustomerTermsAgreement update = new CustomerTermsAgreement();
		update.setCustomerId(customerId);
		update.setOptional1Agree(normalizeYn(optional1Agree, "N"));
		update.setOptional2Agree(normalizeYn(optional2Agree, "N"));

		customerMapper.updateCustomerTermsAgreementOptional(update);
	}

	/**
	 * @param customerId 고객 ID
	 * @param type       1:구매, 2:미구매, 3:체험착용
	 */
	@Transactional
	public void updateCustomerType(Long customerId, String type) {

		customerMapper.updateCustomerType(customerId, type);
	}

	@Transactional
	public void updateCustomerTypeInSale(Long customerId, UpdateCustomerTypeEnum type,
			List<SaleDetailItemData> itemDataList) {
		// 판매 결제 완료 시
		if (type.getCode().equals("SALE")) {
			// 구매로 변경
			updateCustomerType(customerId, "1");

			// 고객 보유 보청기에 추가
			if (!itemDataList.isEmpty() && itemDataList != null && !itemDataList.stream().allMatch(
					Objects::isNull)) {
				List<HearingAid> hearingAidList = new ArrayList<>();

				itemDataList.forEach(item -> {
					if (!Objects.equals(item.getProductDetailData().getCategoryId(), 1)) {
						return;
					}

					HearingAid hearingAid = new HearingAid();
					hearingAid.setCustomerId(customerId);
					hearingAid.setProductId(item.getProductId());

					// inventory에서 최신 serial_number 조회 (입고 처리 후 업데이트된 값 반영)
					String serialNumber = item.getSerialNumber();
					if (item.getInventoryId() != null) {
						Inventory inventory = inventoryMapper.getInventoryById(item.getInventoryId());
						if (inventory != null && inventory.getSerialNumber() != null
								&& !inventory.getSerialNumber().isEmpty()) {
							serialNumber = inventory.getSerialNumber();
						}
					}
					hearingAid.setSerialNumber(serialNumber);

					hearingAid.setSide(item.getSide());
					hearingAid.setRemarks("");
					hearingAid.setUseFlag(false);
					hearingAid.setCanSubsidy(item.getProductDetailData().getCanSubsidy());
					hearingAid.setSaleDetailId(item.getSaleDetailId());
					hearingAid.setExperienceId(item.getExperienceId());

					hearingAidList.add(hearingAid);
				});

				if (!hearingAidList.isEmpty()) {
					hearingAidList.forEach(x -> {
						Long result3 = insertCustomerHearingAid(customerId, x);

						if (result3 != 1) {
							throw new CommonException(
									ExceptionCode.CONSULTATION_FAILED_INSERT_CUSTOMER_HEARING_AID);
						}
					});
				}
			}
		}

		// 판매 결제 취소 시
		else if (type.getCode().equals("SALE_CANCEL")) {
			Long saleFlag = customerMapper.checkSaleByCustomerId(customerId);
			Long experienceFlag = customerMapper.checkExperienceByCustomerId(customerId);

			if (saleFlag > 0) {
				// 이전 판매 건이 있으면 변동 X (이미 구매인 상태)
			} else if (experienceFlag > 0) {
				// 이전 체험 건이 있으면 체험 중으로 변경
				updateCustomerType(customerId, "3");
			} else {
				// 이전 판매, 체험 건이 없으면 미구매로 변경
				updateCustomerType(customerId, "2");
			}

			// 고객 보유 보청기에서 제거 (해당 판매 건의 보청기만 삭제)
			// 결제가 완료되지 않은 판매 건(INPROGRESS)의 경우 보청기가 생성되지 않았을 수 있으므로
			// 삭제 결과가 0이어도 정상으로 처리함
			// 단, 1개 초과 삭제는 데이터 무결성 문제이므로 예외 발생
			if (itemDataList != null && !itemDataList.isEmpty() && !itemDataList.stream().allMatch(
					Objects::isNull)) {
				itemDataList.forEach(x -> {
					if (x.getSaleDetailId() != null) {
						Long result3 = deleteHearingAidsBySaleDetailId(x.getSaleDetailId());

						// Null 안전성 체크 (NPE 방지)
						if (result3 == null) {
							log.warn("보청기 삭제 결과가 null입니다. saleDetailId: {}", x.getSaleDetailId());
							// null인 경우 0과 동일하게 처리 (보청기 없음으로 간주)
							return;
						}

						// result3 = 0: 보청기 없음 (판매가 완납되지 않아 생성 안됨) - 정상
						if (result3 == 0) {
							log.debug("삭제할 보청기가 없습니다. saleDetailId: {}", x.getSaleDetailId());
							return;
						}

						// result3 = 1: 보청기 삭제 성공 - 정상
						if (result3 == 1) {
							log.debug("보청기 삭제 성공. saleDetailId: {}", x.getSaleDetailId());
							return;
						}

						// result3 > 1: 데이터 무결성 문제 (중복 레코드) - 예외 발생
						if (result3 > 1) {
							log.error("보청기 중복 삭제 감지. saleDetailId: {}, 삭제된 개수: {}",
									x.getSaleDetailId(), result3);
							throw new CommonException(
									ExceptionCode.CONSULTATION_FAILED_DELETE_CUSTOMER_HEARING_AID);
						}
					}
				});
			}
		}

		// 그 외 오류
		else {
			throw new CommonException(ExceptionCode.UNKNOWN_ERROR);
		}
	}

	@Transactional
	public void updateCustomerTypeInExperience(Long customerId,
			UpdateCustomerTypeEnum type, ExperienceDetailData experienceDetailData) {
		// 체험 결제(1차 결제) 완료 시
		if (type.getCode().equals("EXPERIENCE")) {
			Long saleFlag = customerMapper.checkSaleByCustomerId(customerId);

			if (saleFlag > 0) {
				// 이전 판매 건이 있으면 변동 X (이미 구매인 상태)
			} else {
				// 그 외에는 체험 중으로 변경
				updateCustomerType(customerId, "2");
			}
		}

		// 체험 결제(1차 결제) 취소 시
		else if (type.getCode().equals("EXPERIENCE_CANCEL")) {
			Long saleFlag = customerMapper.checkSaleByCustomerId(customerId);
			Long experienceFlag = customerMapper.checkExperienceByCustomerId(customerId);

			if (saleFlag > 0 || experienceFlag > 0) {
				// 이전 판매, 체험 건이 있으면 변동 X (이미 구매인 상태)
			} else {
				// 이전 판매, 체험 건이 없으면 미구매로 변경
				updateCustomerType(customerId, "2");
			}
		}

		// 2차 결제 완료 혹은 취소 시 판매 로직
		else {
			List<SaleDetailItemData> itemDataList = new ArrayList<>();

			// 다중 아이템 지원: itemDataList에서 각 아이템 정보 추출
			for (ExperienceDetailItemData item : experienceDetailData.getItemDataList()) {
				itemDataList.add(SaleDetailItemData.builder()
						.productId(item.getProductId())
						.serialNumber(item.getSerialNumber())
						.side(item.getSide())
						.productDetailData(item.getProductDetailData())
						.experienceId(experienceDetailData.getExperienceId())
						.build());
			}

			updateCustomerTypeInSale(customerId, type, itemDataList);
		}
	}

	@Transactional
	public void createCustomerFile(Long customerId, String fileType, List<MultipartFile> files) {

		if (customerMapper.selectCustomerById(customerId) == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		if (files == null || files.isEmpty()) {
			throw new CommonException(ExceptionCode.NOT_FOUND_FILE);
		}

		List<CustomerFile> customerFileList = new ArrayList<>();

		for (MultipartFile file : files) {
			String key = UUID.randomUUID().toString();
			saveFile(key, file, getFileUrl("customer", customerId));
			customerFileList.add(new CustomerFile(customerId, key, getFileUrl("customer"
					, customerId), file.getOriginalFilename(), fileType));
		}
		customerMapper.createCustomerFiles(customerFileList);

	}

	@Transactional
	public void deleteCustomer(Long customerId) {

		customerMapper.deleteCustomer(customerId);

	}

	@Transactional
	public void deleteCustomerFileById(Long customerFileId) {

		CustomerFile file = customerMapper.selectCustomerFileById(customerFileId);
		if (file == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}

		deleteFile(
				file.getFileKey(),
				file.getFileOrgname(),
				file.getFileUrl()
		);

		customerMapper.deleteCustomerFileById(customerFileId);

	}


	@Transactional
	public List<CustomerHearingAid> createCustomerHearingAid(CustomerHearingAid req) {

		customerMapper.insertIndCustomerHearingAid(req);

		List<CustomerHearingAid> hearingAidList =
				customerMapper.selectCustomerHearingAidList(req.getCustomerId());
		for (CustomerHearingAid aid : hearingAidList) {
			if (aid.getProductId() != null) {

				Long productId = aid.getProductId();

				ProductDetailData productDetailData = productMapper.findProductInfoByProductId(productId);
				if (productDetailData == null) {
					throw new CommonException(ExceptionCode.PRODUCT_DETAIL_FAILED);
				}

				List<ProductFileData> allFiles = productMapper.findProductFilesByProductId(productId);

				Map<String, List<ProductFileData>> groupedFiles = allFiles.stream()
						.collect(Collectors.groupingBy(f -> f.getFileType().toUpperCase())); // 대소문자 구분 제거

				ProductDetailResponse productRes = ProductDetailResponse.builder()
						.productDetailData(productDetailData)
						.filesByType(groupedFiles)
						.build();
				aid.setProductDetailData(productRes);
			}
		}

		return hearingAidList;
	}

	@Transactional
	public Long insertCustomerHearingAid(Long customerId, HearingAid hearingAid) {
		return customerMapper.insertCustomerHearingAid(customerId, hearingAid);
	}

	@Transactional
	public List<CustomerHearingAid> updateCustomerHearingAid(CustomerHearingAid req) {

		customerMapper.updateCustomerHearingAid(req);

		CustomerHearingAid row = customerMapper.selectCustomerHearingAid(req.getCustomerHearingAidId());
		if (row == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}
		syncInventoryWithCustomerHearingAid(row, req);

		List<CustomerHearingAid> hearingAidList =
				customerMapper.selectCustomerHearingAidList(row.getCustomerId());
		for (CustomerHearingAid aid : hearingAidList) {
			if (aid.getProductId() != null) {

				Long productId = aid.getProductId();

				ProductDetailData productDetailData = productMapper.findProductInfoByProductId(productId);
				if (productDetailData == null) {
					throw new CommonException(ExceptionCode.PRODUCT_DETAIL_FAILED);
				}

				productDetailData.setHearingAidOutputName(
						productMapper.findOutput(productDetailData.getHearingAidOutput()));

				productDetailData.setSaleDate(aid.getSaleDate());
				productDetailData.setSalePrice(aid.getSalePrice());
				productDetailData.setWarrantyPeriod(aid.getWarrantyPeriod());

				List<ProductFileData> allFiles = productMapper.findProductFilesByProductId(productId);

				Map<String, List<ProductFileData>> groupedFiles = allFiles.stream()
						.collect(Collectors.groupingBy(f -> f.getFileType().toUpperCase())); // 대소문자 구분 제거

				ProductDetailResponse productRes = ProductDetailResponse.builder()
						.productDetailData(productDetailData)
						.filesByType(groupedFiles)
						.build();
				aid.setProductDetailData(productRes);
			}


		}

		return hearingAidList;

	}

	/**
	 * 고객 보청기 시리얼·귀 변경 시 연결 재고 반영. 시리얼·귀(재고/판매상세 반영 값)는 요청(req) 기준 — DB 재조회(row)는 매칭 키(sale_detail_id,
	 * experience·품목·귀)용. - 일반 판매: sale_detail → inventory (+ sale_detail.side) - 체험 판매:
	 * experience_detail(복합키) → inventory (sale 미사용)
	 */
	private void syncInventoryWithCustomerHearingAid(CustomerHearingAid row, CustomerHearingAid req) {
		if (req.getSerialNumber() == null) {
			return;
		}
		if (row.getSaleDetailId() != null) {
			SaleDetailItemData saleDetail = saleMapper.getSaleDetailItemData(row.getSaleDetailId());
			if (saleDetail != null && saleDetail.getInventoryId() != null) {
				inventoryMapper.updateSerialNumber(saleDetail.getInventoryId(), req.getSerialNumber());
				inventoryMapper.updateInventorySide(saleDetail.getInventoryId(), req.getSide());
				saleMapper.updateSaleDetailSide(saleDetail.getSaleDetailId(), req.getSide());
			}
			return;
		}
		if (row.getExperienceId() != null && row.getProductId() != null && row.getSide() != null) {
			List<Long> invIds = customerMapper.selectInventoryIdsByExperienceProductSide(
					row.getExperienceId(), row.getProductId(), row.getSide());
			if (invIds == null || invIds.isEmpty()) {
				return;
			}
			if (invIds.size() > 1) {
				log.warn(
						"experience_detail 복수 매칭으로 inventory 동기화 생략: experienceId={}, productId={}, side={}, count={}",
						row.getExperienceId(), row.getProductId(), row.getSide(), invIds.size());
				return;
			}
			Long inventoryId = invIds.get(0);
			if (inventoryId == null) {
				return;
			}
			inventoryMapper.updateSerialNumber(inventoryId, req.getSerialNumber());
			inventoryMapper.updateInventorySide(inventoryId, req.getSide());
		}
	}

	/** 고객 목록 sortBy → SQL (화이트리스트) */
	private static final Map<String, String> CUSTOMER_LIST_SORT = Map.of(
			"centerName", ListSortUtils.text("f.center_name"),
			"name", ListSortUtils.text("COALESCE(NULLIF(TRIM(c.alias), ''), c.name)"),
			"birth", "c.birth",
			"type", "c.type",
			"defaultNumber", ListSortUtils.text("cp.number"),
			"agreeType", "ctg.agree_type",
			"isActive", "c.is_active",
			"customerId", "c.customer_id");

	public SearchCustomerRes getCustomerTodayBirth(User user, SearchCustomerReq req) {

		// nameKeyword 미전달(null/빈값) 허용 — FE axios가 빈 쿼리 파라미터를 생략함
		String nameKeyword = req.getNameKeyword();
		req.setNameKeyword(nameKeyword == null
				? ""
				: nameKeyword.trim().replace(" ", "").replace("-", ""));
		List<Integer> getFranchiseIds = new ArrayList<>();
		if (req.isRight() && req.isAll()) {
			List<UserFranchise> userFranchiseList = franchiseService.getUserFranchiseList(
					user.getUserId());
			getFranchiseIds = userFranchiseList.stream()
					.map(UserFranchise::getFranchiseId).toList();
			req.setFranchiseList(getFranchiseIds);
		}
		if (req.isAllFran()) {
			if (!UserFranchiseAccess.hasGlobalFranchiseScope(user)) {
				log.warn("getCustomerTodayBirth에러, 9999포함하고 있지 않음");
				throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
			}
		}
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				CUSTOMER_LIST_SORT,
				"c.customer_id DESC"));
		List<CustomerListRes> list = customerMapper.getCustomerList(req);

		int totalCount = customerMapper.getCustomerListCount(req);
		SearchCustomerRes res = new SearchCustomerRes();

		res.setList(list);
		res.setTotalCount(totalCount);

		return res;

	}

	public void deleteHearingAidsById(Long id) {

		customerMapper.deleteHearingAidsById(id);

	}

	public Long deleteHearingAidsBySaleDetailId(Long saleDetailId) {
		return customerMapper.deleteHearingAidsBySaleDetailId(saleDetailId);
	}

	public Long deleteHearingAidsByExperienceId(Long experienceId) {
		return customerMapper.deleteHearingAidsByExperienceId(experienceId);
	}

	public SearchCustomerRes getSmsCustomerList(SearchCustomerReq req) {

		req.setTypeList(List.of("1", "2", "3"));
		req.setIsActive(true);
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				CUSTOMER_LIST_SORT,
				"c.customer_id DESC"));

		List<CustomerListRes> list = customerMapper.getCustomerList(req);

		int totalCount = customerMapper.getCustomerListCount(req);

		SearchCustomerRes res = new SearchCustomerRes();

		res.setList(list);
		res.setTotalCount(totalCount);

		return res;

	}

	public ChargeRes getFranchiseOwner(int franchiseId) {

		return customerMapper.getFranchiseOwner(franchiseId);
	}

	public ChargeListRes getChargeList(ChargeListReq req) {

		List<ChargeRes> list = customerMapper.getChargeList(req);

		for (ChargeRes chargeRes : list) {

			int userId = chargeRes.getUserId();

			List<UserFranchise> userFranchiseList = franchiseMapper.getUserFranchise(userId);

			chargeRes.setUserFranchiseList(userFranchiseList);

		}

		int totalCount = customerMapper.getChargeListCount(req);

		ChargeListRes result = new ChargeListRes();

		result.setList(list);
		result.setTotalCount(totalCount);

		return result;

	}

	public List<CustomerListRes> readExcelList(SearchCustomerReq req) {

		return customerMapper.getCustomerList(req);
	}

	public void generateCustomerListExcel(List<CustomerListRes> customerList,
			OutputStream outputStream) throws IOException {
		// ExcelBuilder 사용하여 리팩토링
		com.hanahearing.common.utils.ExcelUtils.ExcelBuilder builder =
				com.hanahearing.common.utils.ExcelUtils.createExcelBuilder("고객목록");

		// 커스텀 색상 헤더 스타일 적용 (251, 226, 213 - 기존과 동일한 색상)
		CellStyle customHeaderStyle =
				com.hanahearing.common.utils.ExcelUtils.createCustomColorHeaderStyle(builder.getWorkbook(),
						251, 226, 213);
		builder.getStyles().put("header", customHeaderStyle);

		// 헤더 정의
		String[] headers = {"센터 이름", "고객명", "생년월일", "고객 분류",
				"전화번호", "주소", "사용중 보청기", "보유중 보청기", "활성 여부", "참고사항"};
		builder.createHeaders(headers);

		// 데이터 작성
		DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

		for (CustomerListRes customer : customerList) {
			Object[] rowData = {
					customer.getCenterName() != null ? customer.getCenterName() : "", // 센터이름
					customer.getName() != null ? customer.getName() : "", // 고객명
					customer.getBirth() != null ? customer.getBirth().format(dateFormatter) : "", // 생년월일
					customer.getTypeName() != null ? customer.getTypeName() : "", // 고객분류
					customer.getDefaultNumber() != null ? customer.getDefaultNumber() : "", // 전화번호
					customer.getDefaultAddress() != null ? customer.getDefaultAddress() : "", // 주소
					customer.getProductInUse() != null ? convertEnterChar(customer.getProductInUse()) : "",
					// 보청기(사용중)
					customer.getProductInHold() != null ? convertEnterChar(customer.getProductInHold()) : "",
					// 보청기(보유중)
					customer.getIsActive() != null ? (customer.getIsActive() ? "활성" : "비활성") : "", // 활성 여부
					customer.getRemarks() != null ? convertEnterChar(customer.getRemarks()) : "" // 참고사항
			};
			builder.addDataRow(rowData);
		}

		// 열 너비 자동 조정 후 출력
		byte[] excel = builder.autoSizeColumns().build();
		outputStream.write(excel);
		outputStream.flush();
	}

	public List<Customer> getCustomerTodayBirth() {
		return customerMapper.selectCustomerTodayBirth();
	}

	private void validateDuplicatePhoneNumbers(List<PhoneNumber> phoneList) {
		if (phoneList == null || phoneList.isEmpty()) {
			return;
		}

		// 전화번호 기준 중복 확인 (공백 제거 후 비교)
		Set<String> uniqueNumbers = new HashSet<>();
		for (PhoneNumber phone : phoneList) {
			String number = phone.getNumber();
			if (number != null) {
				String trimmed = number.trim();
				if (!uniqueNumbers.add(trimmed)) {
					throw new CommonException(ExceptionCode.DUPLICATE_PHONE_NUMBER);
				}
			}
		}
	}

	private void normalizePhoneNumbers(List<PhoneNumber> phoneList) {
		if (phoneList == null) {
			return;
		}

		for (PhoneNumber phone : phoneList) {
			if (phone.getNumber() != null) {
				String normalized = phone.getNumber().replaceAll("[^0-9]", ""); // 숫자만 남김
				phone.setNumber(normalized);
			}
		}
	}

	private String convertEnterChar(String param) {
		if (param == null || param.isEmpty()) {
			return "";
		}
		// 엑셀 셀에서 개행되도록 \n을 실제 줄바꿈으로 변환하고, CRLF/CR도 정규화
		String normalized = param.replace("\r\n", "\n").replace("\r", "\n");
		return normalized.replace("\\n", "\n");
	}

	@Transactional
	public Memo createMemo(User user, Long customerId, CreateMemoReq req) {
		if (req.getDate() == null) {
			throw new CommonException(ExceptionCode.MEMO_NO_DATE);
		}
		customerMapper.insertMemo(user, customerId, req);
		return customerMapper.selectMemo(req.getMemoId());
	}

	public List<CustomMiddleMemoData> getMemos(GetMemosReq req) {
		return customerMapper.getMemosForCustomMiddleService(req);
	}

	@Transactional
	public Memo patchMemo(User user, PatchMemoReq req) {
		if (req.getDate() == null) {
			throw new CommonException(ExceptionCode.MEMO_NO_DATE);
		}
		customerMapper.updateMemo(user, req);
		return customerMapper.selectMemo(req.getMemoId());
	}

	@Transactional
	public Void deleteMemo(User user, DeleteMemoReq req) {
		customerMapper.deleteMemo(req);
		return null;
	}

	@Transactional
	public void copyCustomer(CopyCustomerReq req) {
		Long sourceCustomerId = req.getCustomerId();
		Integer targetFranchiseId = req.getFranchiseId();

		// 1. 소스 고객 전체 데이터 조회
		CustomerRes source = getCustomerDetail(sourceCustomerId);
		Customer sourceCustomer = source.getCustomerInfo();

		// 2. 소스 고객 기본정보 → CustomerRegisterRequest 변환 (forceInsert=true로 중복검사 스킵)
		CustomerRegisterRequest customerReq = CustomerRegisterRequest.from(sourceCustomer);
		customerReq.setFranchiseId(targetFranchiseId);
		customerReq.setForceInsert(true);
		customerReq.setDuplicateCheck(false);

		// 연락처 복사 (ID 제거하여 새로 insert)
		List<CustomerPhoneNumber> srcPhones = source.getCustomerPhoneNumberList();
		if (srcPhones != null) {
			List<CustomerRegisterRequest.PhoneNumber> phoneList = srcPhones.stream()
					.map(p -> {
						CustomerRegisterRequest.PhoneNumber dto = new CustomerRegisterRequest.PhoneNumber();
						dto.setPhoneType(p.getPhoneType());
						dto.setNumber(p.getNumber());
						dto.setDefaultFlag(p.getDefaultFlag());
						return dto;
					}).toList();
			customerReq.setCustomerPhoneNumberList(phoneList);
		}

		// 주소 복사
		List<CustomerAddress> srcAddresses = source.getCustomerAddressList();
		if (srcAddresses != null) {
			List<CustomerRegisterRequest.Address> addressList = srcAddresses.stream()
					.map(a -> {
						CustomerRegisterRequest.Address dto = new CustomerRegisterRequest.Address();
						dto.setAddressType(a.getAddressType());
						dto.setAddress(a.getAddress());
						dto.setZipcode(a.getZipcode());
						dto.setDefaultFlag(a.getDefaultFlag());
						dto.setMailReceivableFlag(a.getMailReceivableFlag());
						return dto;
					}).toList();
			customerReq.setCustomerAddressList(addressList);
		}

		// 기타정보 복사
		List<CustomerExtraInfo> srcExtraInfos = source.getCustomerExtraInfoList();
		if (srcExtraInfos != null) {
			List<CustomerRegisterRequest.ExtraInfo> extraInfoList = srcExtraInfos.stream()
					.map(e -> {
						CustomerRegisterRequest.ExtraInfo dto = new CustomerRegisterRequest.ExtraInfo();
						dto.setInfoValue(e.getInfoValue());
						return dto;
					}).toList();
			customerReq.setCustomerExtraInfoList(extraInfoList);
		}

		// 3. 타겟 franchise에 신규 고객 생성 (연락처·주소·기타정보 포함)
		// 가입경로 "본사 리퍼럴"로 고정
		customerReq.setReferralSource("본사 리퍼럴");
		customerReq.setReferralSourceDetail(null);
		Long newCustomerId = createCustomer(customerReq);

		// 4. 오디오그램 복사
		List<Audiogram> audiograms = customerAudiogramService.getCustomerAudiogramList(sourceCustomerId);
		for (Audiogram src : audiograms) {
			src.setAudiogramId(null); // auto-increment
			src.setCustomerId(newCustomerId);
			customerAudiogramService.insertCustomerAudiogram(src);
		}

		// 5. 상담내역(consultation) 복사
		GetCustomerMiddleCardReq consultReq = GetCustomerMiddleCardReq.builder()
				.customerId(sourceCustomerId)
				.build();
		List<ConsultationCardData> consultationList =
				consultationMapper.getConsultationForCustomerMiddleCard(consultReq);

		// 보청기 상품 정보 불러오기
		consultationList.forEach(consultationCardData ->
				consultationCardData.getHearingAidInfoList().forEach(aid -> aid.setProductDetailData(
						productMapper.findProductInfoByProductId(aid.getProductId())
				))
		);

		for (ConsultationCardData src : consultationList) {
			InsertConsultationReq insertReq = InsertConsultationReq.builder()
					.customerId(newCustomerId)
					.franchiseId((long) targetFranchiseId)
					.managerId(src.getManagerId())
					.consultationDate(src.getConsultationDate())
					.hearingAidInfoId(null) // 복사 후 보유보청기 ID 불일치 방지
					.type1(src.getType1())
					.type2(src.getType2())
					.title(src.getTitle())
					.complain(src.getComplain())
					.action(src.getAction())
					.record(src.getRecord())
					.plan(src.getPlan())
					.transcript(src.getContent())
					.build();
			consultationMapper.insertConsultation(insertReq);
		}

		// 6. 메모내역 복사
		GetMemosReq memoReq = GetMemosReq.builder()
				.customerId(sourceCustomerId)
				.build();
		List<CustomMiddleMemoData> memoDataList = getMemos(memoReq);
		for (CustomMiddleMemoData src : memoDataList) {
			customerMapper.insertMemoForCopy(
					newCustomerId,
					targetFranchiseId,
					src.getManagerId(),
					src.getDate(),
					src.getMemo()
			);
		}
	}
}
