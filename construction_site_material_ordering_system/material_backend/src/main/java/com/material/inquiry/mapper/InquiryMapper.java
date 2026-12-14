package com.material.inquiry.mapper;

import com.material.inquiry.dto.req.CreateInquiryReq;
import com.material.inquiry.dto.req.GetInquiryListReq;
import com.material.inquiry.dto.res.GetInquiryDetailRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDateTime;
import java.util.List;

@Mapper
public interface InquiryMapper {

    void insertInquiry(@Param("req") CreateInquiryReq createInquiryReq);
    GetInquiryDetailRes getInquiryDetail(Long inquiryId);
    List<GetInquiryDetailRes> getInquiryList(@Param("req") GetInquiryListReq getInquiryListReq);
    void updateStatus(Long inquiryId, String status);
    Long deleteInquiry(Long inquiryId);
    Long getInquiryCount(String status);

    Long getInquiryCountBefore(@Param("status") String status, @Param("todayStart") LocalDateTime todayStart);
}
