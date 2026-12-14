package com.hanahearing.product.mapper;

import com.hanahearing.domain.Product;
import com.hanahearing.domain.ProductFile;
import com.hanahearing.domain.ProductHearingAidDetail;
import com.hanahearing.product.dto.ProductData;
import com.hanahearing.product.dto.ProductDetailData;
import com.hanahearing.product.dto.ProductExcelData;
import com.hanahearing.product.dto.ProductFileData;
import com.hanahearing.product.dto.ProductSaleHistoryItemData;
import com.hanahearing.product.dto.request.SaleHistoryReq;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ProductMapper {
	// select


	// 상품 조회 (단건)
	Product findProductById(@Param("productId") Long productId);

	// 상품 전체 조회
	List<Product> findProductAll();

	// 상품 조회 페이지 상품 조회 (필터 & 검색)
	List<ProductData> findProductFiltered(
			@Param("categoryId") Integer categoryId,
			@Param("manufacturerId") Integer manufacturerId,
			@Param("platformId") Integer platformId,
			@Param("typeValue") String typeValue,
			@Param("outputValue") String outputValue,
			@Param("serialNumber") String serialNumber,
			@Param("productName") String productName,
			@Param("isPromotion") Boolean isPromotion,
			@Param("isSubsidy") Boolean isSubsidy,
			@Param("pageSize") int pageSize,
			@Param("offset") int offset,
			@Param("manufacturerName") String manufacturerName,
			@Param("showAvailable") Boolean showAvailable,
			@Param("chargingType") String chargingType,
			@Param("orderBy") String orderBy);

	// 상품 조회 개수
	Long countProductFiltered(
			@Param("categoryId") Integer categoryId,
			@Param("manufacturerId") Integer manufacturerId,
			@Param("platformId") Integer platformId,
			@Param("typeValue") String typeValue,
			@Param("outputValue") String outputValue,
			@Param("serialNumber") String serialNumber,
			@Param("productName") String productName,
			@Param("isPromotion") Boolean isPromotion,
			@Param("isSubsidy") Boolean isSubsidy,
			@Param("manufacturerName") String manufacturerName,
			@Param("showAvailable") Boolean showAvailable,
			@Param("chargingType") String chargingType);

	// 상품 페이지 상품 상세 조회 (보청기)
	ProductDetailData findProductInfoByProductId(@Param("productId") Long productId);

	boolean existsProductHearingAidDetailByProductId(@Param("productId") Long productId);

	List<ProductFileData> findProductFilesByProductId(@Param("productId") Long productId);

	ProductFileData findProductThumbnailFileByProductId(@Param("productId") Long productId);

	List<ProductExcelData> findProductInfoAll(
			Integer categoryId,
			Integer manufacturerId,
			Integer platformId,
			String typeValue,
			String outputValue,
			String productName,
			String serialNumber,
			Boolean isPromotion,
			Boolean isSubsidy,
			String manufacturerName, Boolean showAvailable);

	// insert

	// 상품 추가
	void insertProduct(Product product);

	// 보청기 상세정보 추가
	void insertProductHearingAidDetail(ProductHearingAidDetail productHearingAidDetail);

	void insertProductFile(List<ProductFile> productFileList);

	// update

	// 상품 기본 정보 업데이트
	void updateProduct(Product product);

	/** 종료일이 지난 프로모션 상품 is_promotion 일괄 종료 */
	int expirePromotionsPastEndDate(@Param("today") LocalDate today);

	/** 종료일이 지난 제조사 프로모션 상품 is_manufacturer_promotion 일괄 종료 */
	int expireManufacturerPromotionsPastEndDate(@Param("today") LocalDate today);

	// 보청기 상세정보 업데이트
	void updateProductHearingAidDetail(ProductHearingAidDetail productHearingAidDetail);


	// delete
	// 상품 페이지에서 상품 삭제
	void updateProductDeletedInfo(@Param("productId") Long productId);

	// 상품 삭제
	void deleteProduct(@Param("id") Long id);

	// 상품 파일 삭제
	void deleteProductFilesByProductId(@Param("productId") Long productId);

	void deleteProductFilesByKeys(@Param("productId") Long productId,
			@Param("deleteKeys") List<String> deleteKeys);

	List<String> findOutput(String hearingAidOutput);

	List<String> findSerialNumber(Long productId);

	List<ProductSaleHistoryItemData> getSaleHistoryByProduct(SaleHistoryReq req);

	Integer getSaleHistoryByProductCount(SaleHistoryReq req);

	List<ProductData> getProductExcelDataNew(
			@Param("categoryId") Integer categoryId,
			@Param("manufacturerId") Integer manufacturerId,
			@Param("platformId") Integer platformId,
			@Param("typeValue") String typeValue,
			@Param("outputValue") String outputValue,
			@Param("serialNumber") String serialNumber,
			@Param("productName") String productName,
			@Param("isPromotion") Boolean isPromotion,
			@Param("isSubsidy") Boolean isSubsidy,
			@Param("manufacturerName") String manufacturerName,
			@Param("showAvailable") Boolean showAvailable,
			@Param("chargingType") String chargingType);

	// 엑셀 다운로드용 추가 메서드

	// 모든 상품 조회 (엑셀 다운로드용)
	List<Product> getAllProducts();

	// 상품 ID 리스트로 보청기 상세 정보 조회
	List<ProductHearingAidDetail> getHearingAidDetailsByProductIds(
			@Param("productIds") List<Long> productIds);

	// 카테고리 ID로 카테고리명 조회
	String getCategoryNameById(@Param("categoryId") Integer categoryId);

	// 제조사 ID로 제조사명 조회
	String getManufacturerNameById(@Param("manufacturerId") Integer manufacturerId);

	// 플랫폼 ID로 플랫폼명 조회
	String getPlatformNameById(@Param("platformId") Integer platformId);

	// 보청기 출력 ID로 출력 값 조회
	String getHearingAidOutputValueById(@Param("outputId") Long outputId);

	// hearing_aid_type ID로 값 조회
	String getHearingAidTypeValueById(@Param("typeId") Long typeId);

	// hearing_aid_battery ID로 값 조회
	String getHearingAidBatteryValueById(@Param("batteryId") Long batteryId);

	void deleteProductHearingAidDetailByProductId(Long productId);
}
