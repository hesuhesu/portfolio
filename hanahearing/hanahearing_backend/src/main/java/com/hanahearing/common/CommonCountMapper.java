package com.hanahearing.common;

import org.apache.ibatis.annotations.Mapper;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;

@Mapper
public interface CommonCountMapper {
    int readDocumentCountOfDay(@Param("targetTable") String targetTable, @Param("day") String day);
}
