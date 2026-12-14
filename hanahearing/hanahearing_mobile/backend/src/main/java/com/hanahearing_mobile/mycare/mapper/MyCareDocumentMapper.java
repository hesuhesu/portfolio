package com.hanahearing_mobile.mycare.mapper;

import com.hanahearing_mobile.mycare.dto.MyCareDocumentRow;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

/** 급여·적합관리 등록 문서 — HomeMapper documentCount 와 동일 소스 */
@Mapper
public interface MyCareDocumentMapper {

	List<MyCareDocumentRow> selectDocumentsByCustomerId(@Param("customerId") Long customerId);
}
