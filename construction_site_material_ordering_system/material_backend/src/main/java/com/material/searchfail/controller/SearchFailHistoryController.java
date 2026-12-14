package com.material.searchfail.controller;

import com.material.common.DefaultRes;
import com.material.common.PaginationReq;
import com.material.searchfail.dto.res.GetSearchFailHistoryRes;
import com.material.searchfail.service.SearchFailHistoryFileDownloadService;
import com.material.searchfail.service.SearchFailHistoryService;
import com.material.user.auth.dto.res.LoginRes;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/search/fail")
@RequiredArgsConstructor
@Slf4j
public class SearchFailHistoryController {
    private final SearchFailHistoryService searchFailHistoryService;
    private final SearchFailHistoryFileDownloadService searchFailHistoryFileDownloadService;

    @GetMapping
    @Operation(summary = "검색 실패 리스트 조회 (lv1 이용자만 가능)", description = "검색 실패 리스트 조회")
    @PreAuthorize("@authz.lv1User(#user)")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetSearchFailHistoryRes>>> getSearchFailList(
            @AuthenticationPrincipal LoginRes user,
            @Valid @ParameterObject PaginationReq paginationReq
    )
    {
        log.info("검색 실패 리스트 조회[getSearchFailList] 호출 - user : {}, req : {}", user, paginationReq);
        return DefaultRes.build(searchFailHistoryService.getSearchFailList(paginationReq));
    }

    @GetMapping("/site")
    @Operation(summary = "현장 별 검색 실패 리스트 조회 (lv2 ~ lv3 이용자만 가능)", description = "검색 실패 리스트 조회")
    @PreAuthorize("@authz.lv2ToLv3UserInTheSites(#user, #siteIds)")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetSearchFailHistoryRes>>> getSearchFailListPerSites(
            @AuthenticationPrincipal LoginRes user,
            @Valid @ParameterObject PaginationReq paginationReq,
            @RequestParam List<Long> siteIds
    ) {
        log.info("현장 별 검색 실패 리스트 조회[getSearchFailListPerSites] 호출 - user : {}, req : {}, siteIds : {}", user, paginationReq, siteIds);
        return DefaultRes.build(searchFailHistoryService.getSearchFailListPerSiteIds(paginationReq, siteIds));
    }

    @GetMapping("/excel/download")
    @Operation(summary = "검색 실패 리스트 엑셀 다운로드 (lv1 이용자만 가능) ", description = "검색 실패 리스트 엑셀 다운로드")
    @PreAuthorize("@authz.lv1User(#user)")
    public ResponseEntity<byte[]> downloadSearchFailHistory(
            @AuthenticationPrincipal LoginRes user
    ) {
        log.info("검색 실패 리스트 엑셀 다운로드 호출 - user : {}", user);
        try{
            String filename = "자재발주시스템_자재DATA.xlsx";
            byte[] excel = searchFailHistoryFileDownloadService.exportSearchFailHistoryDto(
                    searchFailHistoryService.getSearchFailList(null)
            );
            HttpHeaders httpHeaders = new HttpHeaders();
            httpHeaders.setContentDisposition(
                    ContentDisposition.builder("attachment")
                            .filename(filename, java.nio.charset.StandardCharsets.UTF_8)
                            .build()
            );
            // ✅ XLSX MIME 타입으로 변경
            httpHeaders.setContentType(MediaType.parseMediaType(
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            ));

            return new ResponseEntity<>(excel, httpHeaders, HttpStatus.OK);
        } catch (Exception e) {
            log.error("검색 실패 리스트 엑셀 다운로드 실패 - user : {}, error : {}", user, e.getMessage());
            throw new RuntimeException(e);
        }
    }

    @GetMapping("/excel/download/site")
    @Operation(summary = "현장별 검색 실패 리스트 엑셀 다운로드 (lv2 ~ lv3 이용자만 가능)", description = "검색 실패 리스트 조회")
    @PreAuthorize("@authz.lv2ToLv3UserInTheSites(#user, #siteIds)")
    public ResponseEntity<byte[]> downloadSearchFailHistoryPerSites(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam List<Long> siteIds
    ) {
        log.info("현장별 검색 실패 리스트 엑셀 다운로드 호출 - user : {}", user);
        try{
            String filename = "자재발주시스템_자재DATA.xlsx";
            byte[] excel = searchFailHistoryFileDownloadService.exportSearchFailHistoryDto(
                    searchFailHistoryService.getSearchFailListPerSiteIds(null, siteIds)
            );
            HttpHeaders httpHeaders = new HttpHeaders();
            httpHeaders.setContentDisposition(
                    ContentDisposition.builder("attachment")
                            .filename(filename, java.nio.charset.StandardCharsets.UTF_8)
                            .build()
            );
            // ✅ XLSX MIME 타입으로 변경
            httpHeaders.setContentType(MediaType.parseMediaType(
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            ));

            return new ResponseEntity<>(excel, httpHeaders, HttpStatus.OK);
        } catch (Exception e) {
            log.error("장별 검색 실패 리스트 엑셀 다운로드 실패 - user : {}, error : {}", user, e.getMessage());
            throw new RuntimeException(e);
        }
    }

}
