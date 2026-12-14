package com.hanahearing.product.mapper;

import com.hanahearing.domain.*;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/**
 * 상품 엑셀 업로드 테스트용 매퍼
 * _test 접미사 테이블을 사용하는 테스트 전용 매퍼
 */
@Mapper
public interface ProductExcelUploaderTestMapper {
    
    // 참조 데이터 조회
    Integer findCategoryIdByName(@Param("categoryName") String categoryName);
    Integer findManufacturerIdByName(@Param("manufacturerName") String manufacturerName);
    Integer findPlatformIdByName(@Param("platformName") String platformName);
    
    // 상품 존재 확인
    boolean existsProductById(@Param("productId") Long productId);
    
    // 상품 CRUD
    void insertProduct(Product product);
    void updateProduct(Product product);
    
    // 보청기 상세 정보 존재 확인
    boolean existsProductHearingAidDetailByProductId(@Param("productId") Long productId);
    
    // 보청기 상세 정보 CRUD
    void insertProductHearingAidDetail(ProductHearingAidDetail detail);
    void updateProductHearingAidDetail(ProductHearingAidDetail detail);
    
    // 참조 데이터 생성 (기존 패턴 적용)
    void insertProductCategory(ProductCategory category);
    void insertManufacturer(Manufacturer manufacturer);
    void insertPlatform(Platform platform);
    
    // 보청기 타입 조회/생성
    Long findHearingAidTypeIdByValue(@Param("typeValue") String typeValue, @Param("manufacturerId") Integer manufacturerId);
    void insertHearingAidType(HearingAidType hearingAidType);
    
    // 보청기 출력 조회/생성
    Long findHearingAidOutputIdByValue(@Param("outputValue") String outputValue, @Param("manufacturerId") Integer manufacturerId);
    void insertHearingAidOutput(HearingAidOutput hearingAidOutput);
    
    // 보청기 배터리 조회/생성
    Long findHearingAidBatteryIdByValue(@Param("batteryValue") String batteryValue, @Param("manufacturerId") Integer manufacturerId);
    void insertHearingAidBattery(HearingAidBattery hearingAidBattery);
}