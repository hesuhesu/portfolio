package com.hanahearing.insurance.mapper;

import com.hanahearing.domain.FaxFittingOrderLog;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 팩스 적합차수 MyBatis 매퍼 (보존된 메소드들만)
 */
@Mapper
public interface FaxFittingOrderMapper {
    
    /**
     * sendKey로 로그 조회
     */
    FaxFittingOrderLog findBySendKey(@Param("sendKey") String sendKey);
    
    /**
     * 판매별 이력 조회
     */
    List<FaxFittingOrderLog> findBySaleId(@Param("saleId") Long saleId);
}