package com.hanahearing.product.mapper;

import com.hanahearing.domain.*;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ProductExcelUploaderMapper {
    
    // Lookup methods for ID conversion
    Integer findCategoryIdByName(@Param("categoryName") String categoryName);
    Integer findManufacturerIdByName(@Param("manufacturerName") String manufacturerName);
    Integer findPlatformIdByName(@Param("platformName") String platformName);
    
    // Insert methods for reference data
    void insertProductCategory(ProductCategory category);
    void insertManufacturer(Manufacturer manufacturer);
    void insertPlatform(Platform platform);
    
    // Hearing aid type operations
    Long findHearingAidTypeIdByValue(@Param("typeValue") String typeValue, @Param("manufacturerId") Integer manufacturerId);
    void insertHearingAidType(HearingAidType hearingAidType);
    
    // Hearing aid output operations
    Long findHearingAidOutputIdByValue(@Param("outputValue") String outputValue, @Param("manufacturerId") Integer manufacturerId);
    void insertHearingAidOutput(HearingAidOutput hearingAidOutput);
    
    // Hearing aid battery operations
    Long findHearingAidBatteryIdByValue(@Param("batteryValue") String batteryValue, @Param("manufacturerId") Integer manufacturerId);
    void insertHearingAidBattery(HearingAidBattery hearingAidBattery);
    
    // Existence checks
    boolean existsProductById(@Param("productId") Long productId);
    boolean existsProductHearingAidDetailByProductId(@Param("productId") Long productId);
    
    // Product operations
    void insertProduct(Product product);
    void updateProduct(Product product);
    
    // Product hearing aid detail operations
    void insertProductHearingAidDetail(ProductHearingAidDetail detail);
    void updateProductHearingAidDetail(ProductHearingAidDetail detail);
}