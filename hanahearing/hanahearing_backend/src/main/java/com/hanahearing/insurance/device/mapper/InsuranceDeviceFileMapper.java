package com.hanahearing.insurance.device.mapper;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

/**
 * 보험 장치 파일 매퍼
 */
@Mapper
public interface InsuranceDeviceFileMapper {
    
    /**
     * 파일 키 목록으로 특정 파일 타입 개수 확인
     * 
     * @param fileKeys 파일 키 목록
     * @param fileType 파일 타입
     * @return 해당 타입의 파일 개수
     */
    int checkFileTypeByKeys(@Param("fileKeys") List<String> fileKeys, @Param("fileType") String fileType);
}