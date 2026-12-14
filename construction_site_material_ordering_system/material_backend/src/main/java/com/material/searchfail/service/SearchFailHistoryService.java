package com.material.searchfail.service;

import com.material.common.PaginationReq;
import com.material.searchfail.dto.res.GetSearchFailHistoryRes;
import com.material.searchfail.mapper.SearchFailHistoryMapper;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class SearchFailHistoryService {
    private final SearchFailHistoryMapper searchFailHistoryMapper;


    @Transactional(readOnly = true)
    public List<GetSearchFailHistoryRes> getSearchFailList(PaginationReq paginationReq) {
        return searchFailHistoryMapper.getSearchFailList(paginationReq);
    }

    @Transactional(readOnly = true)
    public List<GetSearchFailHistoryRes> getSearchFailListPerSiteIds(PaginationReq paginationReq, List<Long> siteIds) {
        return searchFailHistoryMapper.getSearchFailListPerSiteIds(paginationReq, siteIds);
    }
}
