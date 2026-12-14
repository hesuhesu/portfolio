package com.hanahearing.product.mapper;

import com.hanahearing.domain.CategoryTree;
import com.hanahearing.domain.HearingAidBattery;
import com.hanahearing.domain.HearingAidOutput;
import com.hanahearing.domain.HearingAidType;
import com.hanahearing.domain.Manufacturer;
import com.hanahearing.domain.Platform;
import com.hanahearing.domain.ProductCategory;
import com.hanahearing.product.dto.request.BatteryRequest;
import com.hanahearing.product.dto.request.ManufacturerRequest;
import com.hanahearing.product.dto.request.OutputRequest;
import com.hanahearing.product.dto.request.PlatformRequest;
import com.hanahearing.product.dto.request.ProductCategoryRequest;
import com.hanahearing.product.dto.request.TypeRequest;
import com.hanahearing.product.dto.response.BatteryDetailResponse;
import com.hanahearing.product.dto.response.BatteryResponse;
import com.hanahearing.product.dto.response.ManufacturerDetailResponse;
import com.hanahearing.product.dto.response.ManufacturerResponse;
import com.hanahearing.product.dto.response.OutputDetailResponse;
import com.hanahearing.product.dto.response.OutputResponse;
import com.hanahearing.product.dto.response.PlatformDetailResponse;
import com.hanahearing.product.dto.response.PlatformResponse;
import com.hanahearing.product.dto.response.ProductCategoryDetailResponse;
import com.hanahearing.product.dto.response.ProductCategoryResponse;
import com.hanahearing.product.dto.response.TypeDetailResponse;
import com.hanahearing.product.dto.response.TypeResponse;
import com.hanahearing.product.tree.dto.TreeDataRow;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ProductTreeMapper {

	List<ManufacturerResponse> findManufacturerSelectOption();

	List<ProductCategoryResponse> findProductCategorySelectOption(String manufacturerId);

	List<PlatformResponse> findPlatformSelectOption(String manufacturerId, String categoryId);

	List<OutputResponse> findOutputSelectOption(String manufacturerId, String categoryId);

	List<TypeResponse> findTypeSelectOption(String manufacturerId, String categoryId);

	List<BatteryResponse> findBatterySelectOption(String manufacturerId, String categoryId);

	ProductCategoryDetailResponse findProductCategoryById(
			@Param("productCategoryId") Integer productCategoryId);

	ManufacturerDetailResponse findManufacturerById(@Param("manufacturerId") Integer manufacturerId);

	PlatformDetailResponse findPlatformById(@Param("platformId") Integer platformId);

	OutputDetailResponse findOutputById(@Param("hearingAidOutputId") Long hearingAidOutputId);

	TypeDetailResponse findTypeById(@Param("hearingAidTypeId") Long hearingAidTypeId);

	BatteryDetailResponse findBatteryById(@Param("hearingAidBatteryId") Long hearingAidBatteryId);

	void insertProductCategory(ProductCategoryRequest category);

	void insertManufacturer(Manufacturer manufacturer);

	Integer findManufacturerIdByName(@Param("manufacturerName") String manufacturerName);


	void insertPlatform(Platform platform);

	void insertHearingAidOutput(HearingAidOutput output);

	void insertHearingAidType(HearingAidType type);

	void insertHearingAidBattery(HearingAidBattery battery);

	void updateProductCategory(@Param("productCategoryId") int productCategoryId,
			@Param("category") ProductCategoryRequest category);

	void updateManufacturer(@Param("manufacturerId") int manufacturerId,
			@Param("manufacturer") ManufacturerRequest manufacturer);

	void updatePlatform(@Param("platformId") int platformId,
			@Param("platform") PlatformRequest platform);

	void updateHearingAidOutput(@Param("outputId") Long outputId,
			@Param("output") OutputRequest output);

	void updateHearingAidType(@Param("typeId") Long typeId,
			@Param("type") TypeRequest type);

	void updateHearingAidBattery(@Param("batteryId") Long batteryId,
			@Param("battery") BatteryRequest battery);


	void updateProductCategoryDeletedInfo(@Param("productCategoryId") Integer productCategoryId);

	void updateManufacturerDeletedInfo(@Param("manufacturerId") Integer manufacturerId);

	// 삭제되지 않은 상품이 이 플랫폼을 가리키는 건수. 이미 삭제된 상품은 제외한다.
	int countActiveProductByPlatformId(@Param("platformId") Integer platformId);

	void updatePlatformDeletedInfo(@Param("platformId") Integer platformId);

	void updateHearingAidOutputDeletedInfo(@Param("hearingAidOutputId") Long hearingAidOutputId);

	void updateHearingAidTypeDeletedInfo(@Param("hearingAidTypeId") Long hearingAidTypeId);

	void updateHearingAidBatteryDeletedInfo(@Param("hearingAidBatteryId") Long hearingAidBatteryId);


	// category_tree 구현
	List<CategoryTree> findCategoryTree();

	List<ProductCategory> findAllProductCategory();

	List<Manufacturer> findAllManufacturer();

	List<Platform> findAllPlatform();

	List<HearingAidType> findAllHearingAidType();

	List<HearingAidOutput> findAllHearingAidOutput();


	void updateTreeStatus(@Param("platformId") Integer platformId,
			@Param("hearingAidTypeId") Long hearingAidTypeId,
			@Param("hearingAidOutputId") Long hearingAidOutputId);


	// 최종
	List<TreeDataRow> findPlatformTreeInfo();

	List<TreeDataRow> findOutputTreeInfo();

	List<TreeDataRow> findTypeTreeInfo();

	List<TreeDataRow> findBatteryTreeInfo();

	void insertManufacturerLogo(Integer manufacturerId, String fileUrl, String fileOrgName,
			String fileKey);

	void deleteManufacturerLogo(int manufacturerId);
}
