package com.material.inquiry.service;

import com.material.common.PaginationReq;
import com.material.inquiry.dto.req.CompleteInquiryReq;
import com.material.inquiry.dto.req.CreateInquiryReq;
import com.material.inquiry.dto.req.DeleteInquiryReq;
import com.material.inquiry.dto.req.GetInquiryListReq;
import com.material.inquiry.dto.res.DeleteInquiryRes;
import com.material.inquiry.dto.res.GetInquiryDetailRes;
import com.material.inquiry.mapper.InquiryMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static com.material.inquiry.enums.InquiryStatus.COMPLETE;

@Service
@RequiredArgsConstructor
@Slf4j
public class InquiryService {
    private final InquiryMapper inquiryMapper;

    @Transactional
    public GetInquiryDetailRes createInquiry(CreateInquiryReq createInquiryReq) {
        inquiryMapper.insertInquiry(createInquiryReq);
        return inquiryMapper.getInquiryDetail(createInquiryReq.getInquiryId());
    }

    public List<GetInquiryDetailRes> getInquiryList(GetInquiryListReq getInquiryListReq) {
        return inquiryMapper.getInquiryList(getInquiryListReq);
    }

    @Transactional
    public GetInquiryDetailRes completeInquiry(CompleteInquiryReq completeInquiryReq) {
        inquiryMapper.updateStatus(completeInquiryReq.getInquiryId(), COMPLETE.getStatusCode());
        return inquiryMapper.getInquiryDetail(completeInquiryReq.getInquiryId());
    }

    @Transactional
    public DeleteInquiryRes deleteInquiry(DeleteInquiryReq deleteInquiryReq) {
        Long deleteCount = inquiryMapper.deleteInquiry(deleteInquiryReq.getInquiryId());
        return DeleteInquiryRes.builder()
                .deleteCount(deleteCount)
                .build();
    }
}
