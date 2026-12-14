package com.hanahearing.product.service;

import static com.hanahearing.filemanagement.manager.CommonFileManager.deleteFile;
import static com.hanahearing.filemanagement.manager.CommonFileManager.getFileUrl;
import static com.hanahearing.filemanagement.manager.CommonFileManager.saveFile;

import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.common.utils.PromotionPriceApplicator;
import com.hanahearing.domain.CommonFiles;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.Product;
import com.hanahearing.domain.ProductFile;
import com.hanahearing.domain.ProductHearingAidDetail;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.DuplicateDataException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.product.dto.ProductData;
import com.hanahearing.product.dto.ProductDetailData;
import com.hanahearing.product.dto.ProductFileData;
import com.hanahearing.product.dto.ProductSaleHistoryItemData;
import com.hanahearing.product.dto.request.FileMetaDataRequest;
import com.hanahearing.product.dto.request.ProductRequest;
import com.hanahearing.product.dto.request.SaleHistoryReq;
import com.hanahearing.product.dto.response.BatteryResponse;
import com.hanahearing.product.dto.response.ManufacturerResponse;
import com.hanahearing.product.dto.response.OutputResponse;
import com.hanahearing.product.dto.response.PlatformResponse;
import com.hanahearing.product.dto.response.ProductCategoryResponse;
import com.hanahearing.product.dto.response.ProductDetailResponse;
import com.hanahearing.product.dto.response.ProductListResponse;
import com.hanahearing.product.dto.response.ProductResponseData;
import com.hanahearing.product.dto.response.SaleHistoryResponse;
import com.hanahearing.product.dto.response.TypeResponse;
import com.hanahearing.product.mapper.ProductMapper;
import com.hanahearing.product.mapper.ProductTreeMapper;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.exception.ExceptionUtils;
import org.postgresql.util.PSQLException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Slf4j
@Service
@RequiredArgsConstructor
public class ProductService {

	private final ProductMapper productMapper;
	private final FranchiseMapper franchiseMapper;
	private final ProductExcelCreator excelCreator;
	private final ProductTreeMapper productTreeMapper;

	/** 상품 목록 sortBy → SQL (DISTINCT ON 래퍼 바깥 t. alias) */
	private static final Map<String, String> PRODUCT_LIST_SORT = Map.ofEntries(
			Map.entry("categoryName", ListSortUtils.text("t.category_name")),
			Map.entry("manufacturerName", ListSortUtils.text("t.manufacturer_name")),
			Map.entry("platformName", ListSortUtils.text("t.platform_name")),
			Map.entry("productName", ListSortUtils.text("t.product_name")),
			Map.entry("hqPrice", "t.hq_price"),
			Map.entry("franchisePrice", "t.franchise_price"),
			Map.entry("newFranchisePrice", "t.new_franchise_price"),
			Map.entry("specialPrice1", "t.special_price1"),
			Map.entry("specialPrice2", "t.special_price2"),
			Map.entry("phPrice", "t.ph_price"),
			Map.entry("promotionPrice", "t.promotion_price"),
			Map.entry("isPromotion", "t.is_promotion"),
			Map.entry("manufacturerPromotionPrice", "t.manufacturer_promotion_price"),
			Map.entry("isManufacturerPromotion", "t.is_manufacturer_promotion"),
			Map.entry("available", "t.available"),
			Map.entry("updatedAt", "t.updated_at"),
			Map.entry("productId", "t.product_id"));

	// 제조사 select 리스트
	public List<ManufacturerResponse> getManufacturerList() {
		return productTreeMapper.findManufacturerSelectOption();
	}

	// 상품 종류 select 리스트
	public List<ProductCategoryResponse> findProductCategorySelectOption(String manufacturerId) {
		return productTreeMapper.findProductCategorySelectOption(manufacturerId);
	}

	// 플랫폼 select 리스트
	public List<PlatformResponse> findPlatformSelectOption(String manufacturerId,
			String categoryId) {
		return productTreeMapper.findPlatformSelectOption(manufacturerId, categoryId);
	}

	// 출력 select 리스트
	public List<OutputResponse> findOutputSelectOption(String manufacturerId,
			String categoryId) {
		return productTreeMapper.findOutputSelectOption(manufacturerId, categoryId);
	}

	// 타입 select 리스트
	public List<TypeResponse> findTypeSelectOption(String manufacturerId,
			String categoryId) {
		return productTreeMapper.findTypeSelectOption(manufacturerId, categoryId);
	}

	// 배터리 select 리스트
	public List<BatteryResponse> findBatterySelectOption(String manufacturerId,
			String categoryId) {
		return productTreeMapper.findBatterySelectOption(manufacturerId, categoryId);
	}

	// 상품 조회 페이지 상품 조회 - 필터 & 검색 적용
	public ProductListResponse getProductList(
			User user,
			Integer categoryId,
			Integer manufacturerId,
			Integer platformId,
			String typeValue,
			String outputValue,
			String productName,
			String serialNumber,
			Boolean isPromotion,
			Boolean isSubsidy,
			Integer page,
			Integer size,
			String manufacturerName,
			String chargingType,
			String sortBy,
			String sortDir) {
		int offset = (page - 1) * size;

		String orderBy = ListSortUtils.resolveOrderBy(
				sortBy, sortDir, PRODUCT_LIST_SORT, "t.product_id DESC");

		Long total = productMapper.countProductFiltered(
				categoryId,
				manufacturerId,
				platformId,
				typeValue,
				outputValue,
				serialNumber,
				productName,
				isPromotion,
				isSubsidy,
				manufacturerName,
				Objects.equals(user.getRole(), "1"),
				chargingType
		);

		List<ProductData> productDataList = productMapper.findProductFiltered(
				categoryId,
				manufacturerId,
				platformId,
				typeValue,
				outputValue,
				serialNumber,
				productName,
				isPromotion,
				isSubsidy,
				size,
				offset,
				manufacturerName,
				Objects.equals(user.getRole(), "1"),
				chargingType,
				orderBy
		);

		for (ProductData product : productDataList) {
			List<String> l = productMapper.findOutput(product.getHearingAidOutput());
			product.setHearingAidOutputNameList(l);

			List<String> l2 = productMapper.findSerialNumber(product.getProductId());
			product.setSerialNumberList(l2);
			applyMarginRates(product);
		}

		List<ProductResponseData> responseList = productDataList.stream()
				.map(productData -> {
					ProductFileData thumbnail = productMapper.findProductThumbnailFileByProductId(
							productData.getProductId());
					return ProductResponseData.builder()
							.productData(productData)
							.thumbnail(thumbnail)
							.build();
				}).toList();

		return new ProductListResponse(total, responseList);
	}


	// 상품 상세 조회(보청기)
	public ProductDetailResponse getProductDetailInfo(Long productId) {
		ProductDetailData productDetailData = productMapper.findProductInfoByProductId(productId);
		if (productDetailData == null) {
			throw new CommonException(ExceptionCode.PRODUCT_DETAIL_FAILED);
		}

		productDetailData.setHearingAidOutputName(
				productMapper.findOutput(productDetailData.getHearingAidOutput()));
		applyMarginRates(productDetailData);

		List<ProductFileData> allFiles = productMapper.findProductFilesByProductId(productId);

		Map<String, List<ProductFileData>> groupedFiles = allFiles.stream()
				.collect(Collectors.groupingBy(f -> f.getFileType().toUpperCase())); // 대소문자 구분 제거

		return ProductDetailResponse.builder()
				.productDetailData(productDetailData)
				.filesByType(groupedFiles)
				.build();
	}


	// 상품 등록(보청기)
	@Transactional
	public Long addProduct(ProductRequest req, List<MultipartFile> files, int userId) {
		try {
			Product addedProduct = toProduct(req);
			addedProduct.setRegistrationDate(LocalDate.now());
			productMapper.insertProduct(addedProduct);
			if (addedProduct.getProductId() == null) {
				throw new CommonException(ExceptionCode.PRODUCT_INSERT_FAILED);
			}

			log.info("===> 파일 정보 : {}", req.getFileMetaJson());
			log.info("===> 파일 : {}", files);

			// 썸네일, 메뉴얼 파일 등록
			if (req.getFileMetaJson() != null && files != null) {
				log.info("===> 파일 등록 시작 <===");
				List<ProductFile> fileList = toProductFileList(req, files, addedProduct.getProductId());
				log.info("===> 파일 변환 : {}", fileList);
				saveProductFiles(fileList, req, files);
				productMapper.insertProductFile(fileList);
			}

			// 상품 타입이 보청기일 경우 상세 정보 insert
			if (req.getCategoryId() == 1) {
				productMapper.insertProductHearingAidDetail(
						toProductHearingAidDetail(addedProduct.getProductId(), req));
			}
			return addedProduct.getProductId();
		} catch (DataIntegrityViolationException e) {
			Throwable cause = ExceptionUtils.getRootCause(e);
			if (cause instanceof PSQLException psqlEx) {
				String code = psqlEx.getSQLState();
				switch (code) {
					case "23505" -> throw new DuplicateDataException();      // unique
					case "23503" -> throw new CommonException(ExceptionCode.INVALID_FOREIGN_KEY);  // fk
					case "23502" ->
							throw new CommonException(ExceptionCode.NULL_NOT_ALLOWED);      // not null
					case "23514" -> throw new CommonException(ExceptionCode.INVALID_VALUE);         // check
				}
			}
		}
		throw new CommonException(ExceptionCode.PRODUCT_INSERT_FAILED);
	}


	// 상품 정보 수정
	@Transactional
	public Long updateProduct(Long productId, ProductRequest req, List<MultipartFile> files,
			int userId) {
		Product existingProduct = productMapper.findProductById(productId);
		if (existingProduct == null) {
			throw new CommonException(ExceptionCode.INVALID_PRODUCT_ID);
		}

		Product productToUpdate = toProduct(req);
		productToUpdate.setProductId(productId);
		productToUpdate.setUpdatedAt(LocalDate.now());
		productToUpdate.setRegistrationDate(existingProduct.getRegistrationDate());
		productMapper.updateProduct(productToUpdate);

		// 파일 수정 처리 추가
		List<ProductFileData> existingFiles = productMapper.findProductFilesByProductId(
				productId); // 기존 파일 목록

		log.info("기존 파일(비교 대상) : {}", existingFiles);

		// 수정 요청 중 UUID가 있는 것만 추출
		Set<String> uuidExist = Optional.ofNullable(req.getFileMetaJson())
				.orElse(List.of()) // null이면 빈 리스트로
				.stream()
				.map(FileMetaDataRequest::getFileKey)
				.filter(key -> key != null && !key.isBlank())
				.collect(Collectors.toSet());

		log.info("수정 요청 중 UUID가 있는 것(비교 대상) : {}", uuidExist);

		// 삭제 -> 기존 파일 중 수정 요청에 없는 UUID
		List<String> deleteKeys = existingFiles.stream()
				.map(ProductFileData::getFileKey)
				.filter(key -> key != null && !key.isBlank())
				.filter(key -> !uuidExist.contains(key))
				.toList();

		log.info("기존 파일 중 수정 요청에 없는 UUID(삭제 대상) : {}", deleteKeys);

		log.info("요청 메타데이터 : {}", req.getFileMetaJson());
		log.info("요청 파일 : {}", files);

		// 추가 -> 수정 요청 중 UUID가 없는 새 파일
		List<FileMetaDataRequest> metaList = Optional.ofNullable(req.getFileMetaJson())
				.orElse(Collections.emptyList());
		List<MultipartFile> safeFiles = Optional.ofNullable(files).orElse(List.of());

		List<FileMetaDataRequest> insertMetaList = new ArrayList<>();
		List<MultipartFile> insertFileList = new ArrayList<>();

		int fileCursor = 0;
		for (int i = 0; i < metaList.size(); i++) {
			FileMetaDataRequest meta = metaList.get(i);
			String key = meta.getFileKey();
			log.info("검사 중인 fileKey[{}] = '{}'", i, key);

			if (key == null || key.isBlank()) {
				insertMetaList.add(meta);
				if (fileCursor < safeFiles.size()) {
					insertFileList.add(safeFiles.get(fileCursor));
					log.info("파일 매핑: meta[{}] → file[{}]", i, fileCursor);
				} else {
					log.warn("safeFiles가 부족합니다. fileCursor={}, safeFiles.size()={}", fileCursor,
							safeFiles.size());
				}
				fileCursor++;
			}
		}

		log.info("UUID 없는 새 파일 메타데이터 (insertMetaList): {}", insertMetaList);
		log.info("UUID 없는 새 파일 리스트 (insertFileList): {}", insertFileList);

		List<ProductFile> reqFiles = toProductFileList(insertMetaList, insertFileList, productId);

		// 5. DB 처리
		if (!deleteKeys.isEmpty()) {
			productMapper.deleteProductFilesByKeys(productId, deleteKeys);
		}
		if (!reqFiles.isEmpty()) {
			saveProductFiles(reqFiles, req, files);
			productMapper.insertProductFile(reqFiles);
		}

		if (req.getCategoryId() == 1) {
			boolean exists = productMapper.existsProductHearingAidDetailByProductId(productId);
			var detailToSave = toProductHearingAidDetail(productId, req);
			if (exists) {
				productMapper.updateProductHearingAidDetail(detailToSave);
			} else {
				productMapper.insertProductHearingAidDetail(detailToSave);
			}
		}

		// 기존 상품분류가 보청기였다가 아니게 된 경우
		if (existingProduct.getCategoryId() == 1 && req.getCategoryId() != 1) {
			// 대표 이미지(THUMBNAIL) 제외 파일 모두 삭제
			List<ProductFileData> removeFileList = productMapper.findProductFilesByProductId(
					productId);

			removeFileList.forEach(removeFile -> {
				if (!Objects.equals(removeFile.getFileType(), "THUMBNAIL")) {
					deleteFile(removeFile.getFileKey(), removeFile.getFileOrgName(), removeFile.getFileUrl());
				}
			});

			List<String> removeTargetList = removeFileList.stream()
					.filter(x -> !Objects.equals(x.getFileType(), "THUMBNAIL"))
					.map(CommonFiles::getFileKey).toList();

			if (!removeFileList.isEmpty()) {
				productMapper.deleteProductFilesByKeys(productId, removeTargetList);
			}

			productMapper.deleteProductHearingAidDetailByProductId(productId);
		}

		return productId;
	}


	// 상품 관리 페이지에서 상품 삭제
	@Transactional
	public Long removeProduct(Long productId) {
		Product existingProduct = productMapper.findProductById(productId);
		if (existingProduct == null) {
			throw new CommonException(ExceptionCode.INVALID_PRODUCT_ID);
		}
		productMapper.updateProductDeletedInfo(productId);
		return productId;
	}

	@Transactional
	public void removeProducts(List<Long> productIds) {
		for (Long productId : productIds) {
			Product existingProduct = productMapper.findProductById(productId);
			if (existingProduct == null) {
				throw new CommonException(ExceptionCode.INVALID_PRODUCT_ID);
			}
			productMapper.updateProductDeletedInfo(productId);
		}
	}


	// dto to domain
	public Product toProduct(ProductRequest req) {
		return Product.builder()
				.categoryId(req.getCategoryId())
				.manufacturerId(req.getManufacturerId())
				.platformId(req.getPlatformId())
				.productName(req.getProductName())
				.productNameKor(req.getProductNameKor())
				.productCode(req.getProductCode())
/*                .marginRate(req.getMarginRate())
                .marginAmount(req.getMarginAmount())*/
				.ownBrand(req.getOwnBrand())
				.remarks(req.getRemarks())
				.returnableMonths(req.getReturnableMonths())
				.taxType(req.getTaxType())
				.hqPrice(req.getHqPrice())
				.phPrice(req.getPhPrice())
				.franchisePrice(req.getFranchisePrice())
				.newFranchisePrice(req.getNewFranchisePrice())
				.specialPrice1(req.getSpecialPrice1())
				.specialPrice2(req.getSpecialPrice2())
				.promotionPrice(req.getPromotionPrice())
				.promotionStartDate(req.getPromotionStartDate())
				.promotionEndDate(req.getPromotionEndDate())
				.manufacturerPromotionPrice(req.getManufacturerPromotionPrice())
				.manufacturerPromotionStartDate(req.getManufacturerPromotionStartDate())
				.manufacturerPromotionEndDate(req.getManufacturerPromotionEndDate())
				.manufacturerPromotion(req.getManufacturerPromotion())
				.deleted(false)
				.available(req.getAvailable())
				.promotion(req.getPromotion())
				.canSubsidy(req.getCanSubsidy())
				.stdCode(req.getStdCode())
				.orderRequired(resolveOrderRequired(req))
				.alias(req.getAlias())
				.build();
	}

	/**
	 * 주문 필요 여부. 미입력이면 필요로 저장해 기존 선결제-주문 흐름을 유지한다.
	 */
	private Boolean resolveOrderRequired(ProductRequest req) {
		if (req.getOrderRequired() == null) {
			log.info("주문 필요 여부 미입력 - 필요로 저장합니다. productName={}", req.getProductName());
			return Boolean.TRUE;
		}
		log.info("주문 필요 여부 저장. productName={}, orderRequired={}",
				req.getProductName(), req.getOrderRequired());
		return req.getOrderRequired();
	}


	public ProductHearingAidDetail toProductHearingAidDetail(Long productId, ProductRequest req) {
		return ProductHearingAidDetail.builder()
				.productId(productId)
				.hearingAidTypeKor(req.getHearingAidTypeKor())
				.hearingAidType(req.getHearingAidType())
				.battery(req.getBattery())
				.hearingAidOutput(req.getHearingAidOutput())
				.chargingType(req.getChargingType())
				.productUnit(req.getProductUnit())
				.description(req.getDescription())
				.spec(req.getSpec())
				.standardName(req.getStandardName())
				.warrantyPeriod(req.getWarrantyPeriod())
				.build();
	}

	public List<ProductFile> toProductFileList(ProductRequest req, List<MultipartFile> files,
			Long productId) {

		// 파일 메타데이터 리스트 가져옴
		List<FileMetaDataRequest> metaDatas = req.getFileMetaJson();

		// 둘 중 하나라도 없으면 빈 리스트 반환
		if (files == null || files.isEmpty() || metaDatas == null) {
			return List.of();
		}

		// 파일 개수와 메타데이터 개수가 다르면 에러 → 매칭 실패
		if (files.size() != metaDatas.size()) {
			throw new CommonException(ExceptionCode.INVALID_META_DATA);
		}

		// 최종 결과 리스트
		List<ProductFile> result = new ArrayList<>();

		// 메타데이터와 파일을 index 기준으로 하나씩 매핑
		for (int i = 0; i < files.size(); i++) {
			MultipartFile file = files.get(i);
			FileMetaDataRequest meta = metaDatas.get(i); // 각각의 메타데이터

			if (file == null || file.isEmpty()) {
				log.info("파일이 비어있음");
				throw new CommonException(ExceptionCode.INVALID_META_DATA);
			}

			// 파일 저장 시 사용할 고유 키(UUID)
			String key = UUID.randomUUID().toString();

			// 최종 ProductFile 도메인 객체 생성
			result.add(ProductFile.builder()
					.productId(productId) // 상품 ID
					.fileType(meta.getFileType().toUpperCase()) // 파일 타입 (ex. THUMBNAIL)
					.fileOrgname(file.getOriginalFilename()) // 원본 파일명
					.fileKey(key) // 저장 시 사용할 고유 키
					.fileUrl(getFileUrl("product", productId)) // 업로드 경로 URL
					.description(meta.getDescription()) // 파일 설명
					.build());
		}
		return result;
	}

	public List<ProductFile> toProductFileList(List<FileMetaDataRequest> metaList,
			List<MultipartFile> files, Long productId) {
		if (files == null || files.isEmpty() || metaList == null) {
			return List.of();
		}

/*        if (files.size() != metaList.size())
            throw new CommonException(ExceptionCode.INVALID_META_DATA);*/

		List<ProductFile> result = new ArrayList<>();

		for (int i = 0; i < files.size(); i++) {
			MultipartFile file = files.get(i);
			FileMetaDataRequest meta = metaList.get(i);

			if (file == null || file.isEmpty()) {
				log.info("파일이 비어있음");
				throw new CommonException(ExceptionCode.INVALID_META_DATA);
			}

			String key = UUID.randomUUID().toString();

			result.add(ProductFile.builder()
					.productId(productId)
					.fileType(meta.getFileType().toUpperCase())
					.fileOrgname(file.getOriginalFilename())
					.fileKey(key)
					.fileUrl(getFileUrl("product", productId))
					.description(meta.getDescription())
					.build());
		}
		return result;
	}


	public void saveProductFiles(List<ProductFile> fileMetaList, ProductRequest req,
			List<MultipartFile> files) {

		if (fileMetaList == null || fileMetaList.isEmpty() || files == null || files.isEmpty()) {
			return;
		}

		for (int i = 0; i < fileMetaList.size(); i++) {
			ProductFile fileMeta = fileMetaList.get(i);
			MultipartFile file = files.get(i);

			if (file != null && !file.isEmpty()) {
				saveFile(fileMeta.getFileKey(), file, fileMeta.getFileUrl());
			}
		}
	}

	/**
	 * 마진율 분리 계산.
	 * - *Margin: 항상 본부가(원가) 기준
	 * - *PromotionCostMargin: H프로 진행 중·프로모션가가 본부가와 다를 때만 H프로 원가 기준
	 */
	private void applyMarginRates(ProductDetailData product) {
		Long hqCost = product.getHqPrice();
		Long promoCost = PromotionPriceApplicator.resolveMarginCostPrice(
				product.getIsManufacturerPromotion(),
				product.getManufacturerPromotionPrice(),
				product.getManufacturerPromotionStartDate(),
				product.getManufacturerPromotionEndDate(),
				hqCost,
				LocalDate.now());
		boolean splitPromoCost = promoCost != null && hqCost != null && !promoCost.equals(hqCost);

		product.setNewFranchisePriceMargin(
				calculateMargin(product.getNewFranchisePrice(), hqCost));
		product.setFranchisePriceMargin(
				calculateMargin(product.getFranchisePrice(), hqCost));
		product.setSpecialPrice1Margin(
				calculateMargin(product.getSpecialPrice1(), hqCost));
		product.setSpecialPrice2Margin(
				calculateMargin(product.getSpecialPrice2(), hqCost));
		product.setPhPriceMargin(
				calculateMargin(product.getPhPrice(), hqCost));
		product.setPromotionPriceMargin(
				calculateMargin(product.getPromotionPrice(), hqCost));
		product.setManufacturerPromotionPriceMargin(
				calculateMargin(product.getManufacturerPromotionPrice(), hqCost));

		if (splitPromoCost) {
			product.setNewFranchisePricePromotionCostMargin(
					calculateMargin(product.getNewFranchisePrice(), promoCost));
			product.setFranchisePricePromotionCostMargin(
					calculateMargin(product.getFranchisePrice(), promoCost));
			product.setSpecialPrice1PromotionCostMargin(
					calculateMargin(product.getSpecialPrice1(), promoCost));
			product.setSpecialPrice2PromotionCostMargin(
					calculateMargin(product.getSpecialPrice2(), promoCost));
			product.setPhPricePromotionCostMargin(
					calculateMargin(product.getPhPrice(), promoCost));
			product.setPromotionPricePromotionCostMargin(
					calculateMargin(product.getPromotionPrice(), promoCost));
		} else {
			product.setNewFranchisePricePromotionCostMargin(null);
			product.setFranchisePricePromotionCostMargin(null);
			product.setSpecialPrice1PromotionCostMargin(null);
			product.setSpecialPrice2PromotionCostMargin(null);
			product.setPhPricePromotionCostMargin(null);
			product.setPromotionPricePromotionCostMargin(null);
		}
	}

	/** {@link #applyMarginRates(ProductDetailData)} 와 동일 규칙 — 목록/엑셀용 */
	private void applyMarginRates(ProductData product) {
		Long hqCost = product.getHqPrice();
		Long promoCost = PromotionPriceApplicator.resolveMarginCostPrice(
				product.isManufacturerPromotion(),
				product.getManufacturerPromotionPrice(),
				product.getManufacturerPromotionStartDate(),
				product.getManufacturerPromotionEndDate(),
				hqCost,
				LocalDate.now());
		boolean splitPromoCost = promoCost != null && hqCost != null && !promoCost.equals(hqCost);

		product.setNewFranchisePriceMargin(
				calculateMargin(product.getNewFranchisePrice(), hqCost));
		product.setFranchisePriceMargin(
				calculateMargin(product.getFranchisePrice(), hqCost));
		product.setSpecialPrice1Margin(
				calculateMargin(product.getSpecialPrice1(), hqCost));
		product.setSpecialPrice2Margin(
				calculateMargin(product.getSpecialPrice2(), hqCost));
		product.setPhPriceMargin(
				calculateMargin(product.getPhPrice(), hqCost));
		product.setPromotionPriceMargin(
				calculateMargin(product.getPromotionPrice(), hqCost));
		product.setManufacturerPromotionPriceMargin(
				calculateMargin(product.getManufacturerPromotionPrice(), hqCost));

		if (splitPromoCost) {
			product.setNewFranchisePricePromotionCostMargin(
					calculateMargin(product.getNewFranchisePrice(), promoCost));
			product.setFranchisePricePromotionCostMargin(
					calculateMargin(product.getFranchisePrice(), promoCost));
			product.setSpecialPrice1PromotionCostMargin(
					calculateMargin(product.getSpecialPrice1(), promoCost));
			product.setSpecialPrice2PromotionCostMargin(
					calculateMargin(product.getSpecialPrice2(), promoCost));
			product.setPhPricePromotionCostMargin(
					calculateMargin(product.getPhPrice(), promoCost));
			product.setPromotionPricePromotionCostMargin(
					calculateMargin(product.getPromotionPrice(), promoCost));
		} else {
			product.setNewFranchisePricePromotionCostMargin(null);
			product.setFranchisePricePromotionCostMargin(null);
			product.setSpecialPrice1PromotionCostMargin(null);
			product.setSpecialPrice2PromotionCostMargin(null);
			product.setPhPricePromotionCostMargin(null);
			product.setPromotionPricePromotionCostMargin(null);
		}
	}

	private Double calculateMargin(Long sellPrice, Long costPrice) {
		// 원가 0이면 (판매가-원가)/원가 연산에서 0 나누기 발생
		if (sellPrice == null || costPrice == null || sellPrice == 0 || costPrice == 0) {
			return null;
		}

		BigDecimal sell = new BigDecimal(sellPrice);
		BigDecimal cost = new BigDecimal(costPrice);

		// (판매가 - 원가) / 원가 * 100
		BigDecimal margin = sell.subtract(cost)
				.divide(cost, 4, RoundingMode.HALF_UP)
				.multiply(BigDecimal.valueOf(100))
				.setScale(2, RoundingMode.HALF_UP);     // 소수점 둘째 자리까지 반올림

		return margin.doubleValue();
	}

	public byte[] getProductExcel(
			User user,
			Integer franchiseId,
			Integer categoryId,
			Integer manufacturerId,
			Integer platformId,
			String typeValue,
			String outputValue,
			String productName,
			String serialNumber,
			Boolean isPromotion,
			Boolean isSubsidy,
			String manufacturerName,
			String chargingType) {
//		List<ProductExcelData> dataList = productMapper.findProductInfoAll(categoryId,
//				manufacturerId, platformId,
//				typeValue, outputValue, productName, serialNumber, isPromotion, isSubsidy,
//				manufacturerName, Objects.equals(user.getRole(), "1"));
//
//		dataList.forEach(x -> {
//			x.setHearingAidOutputNameList(productMapper.findOutput(x.getHearingAidOutput()));
//			x.setSerialNumberList(productMapper.findSerialNumber(x.getProductId()));
//		});

		if (franchiseId == null) {

			throw new CommonException(ExceptionCode.INVALID_FRANCHISE_DATA);
		}

		Franchise franchise = franchiseMapper.getFranchiseDetail(franchiseId);

		String franchiseCode = franchise.getFranchiseCode();

		List<ProductData> productDataList = productMapper.getProductExcelDataNew(
				categoryId,
				manufacturerId,
				platformId,
				typeValue,
				outputValue,
				serialNumber,
				productName,
				isPromotion,
				isSubsidy,
				manufacturerName,
				Objects.equals(user.getRole(), "1"),
				chargingType
		);

		for (ProductData product : productDataList) {
			List<String> l = productMapper.findOutput(product.getHearingAidOutput());
			product.setHearingAidOutputNameList(l);

			List<String> l2 = productMapper.findSerialNumber(product.getProductId());
			product.setSerialNumberList(l2);
			applyMarginRates(product);
		}

		return excelCreator.exportProductExcel(productDataList, franchiseId, franchiseCode);
//		return excelCreator.exportProductExcel(dataList);
	}

	public SaleHistoryResponse getSaleHistoryByProduct(SaleHistoryReq req) {
		List<ProductSaleHistoryItemData> list = productMapper.getSaleHistoryByProduct(req);
		Integer total = productMapper.getSaleHistoryByProductCount(req);

		return new SaleHistoryResponse(list, total);
	}

	/** 종료일이 지난 프로모션·제조사 프로모션 상품의 플래그를 false로 일괄 종료 */
	@Transactional
	public int expireEndedPromotions() {
		LocalDate today = LocalDate.now();
		int count = productMapper.expirePromotionsPastEndDate(today);
		int manufacturerCount = productMapper.expireManufacturerPromotionsPastEndDate(today);
		int total = count + manufacturerCount;
		if (total > 0) {
			log.info("프로모션 만료 처리 완료: 가맹점 {}건, 제조사 {}건 (기준일: {})", count,
					manufacturerCount, today);
		}
		return total;
	}
}

