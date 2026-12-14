package com.hanahearing.filemanagement.mapper;

import com.hanahearing.domain.CommonFiles;
import org.apache.ibatis.annotations.Mapper;
import org.springframework.data.repository.query.Param;

@Mapper
public interface CommonFileMapper {
    CommonFiles getCommonFiles(@Param("domain") String domain, @Param("key") String key);
}
