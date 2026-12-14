package com.hanahearing_mobile.common.file;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/** 공통 파일 MyBatis Mapper — ${domain}_file 동적 테이블 조회 */
@Mapper
public interface CommonFileMapper {

    CommonFiles getCommonFiles(@Param("domain") String domain, @Param("key") String key);
}
