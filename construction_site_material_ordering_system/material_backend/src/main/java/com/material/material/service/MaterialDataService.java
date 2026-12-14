package com.material.material.service;

import com.material.common.PaginationReq;
import com.material.common.permission.SitePermissionService;
import com.material.common.exception.CommonExceptions;
import com.material.common.parser.CategoryNormUtil;
import com.material.common.parser.CategoryParser;
import com.material.common.validation.CategoryValidater;
import com.material.material.dto.*;
import com.material.material.dto.req.GetCategoryListReq;
import com.material.material.dto.req.SearchMaterialDataCategoryReq;
import com.material.material.dto.req.SearchMaterialDataReq;
import com.material.material.dto.req.UpdateMaterialDataReq;
import com.material.material.dto.res.*;
import com.material.material.enums.MaterialRequestStatus;
import com.material.material.mapper.MaterialMapper;
import com.material.material.mapper.MaterialRequestHistoryMapper;
import com.material.material.mapper.MaterialRequestMapper;
import com.material.notification.enums.RequestType;
import com.material.notification.service.NotificationService;
import com.material.purchase.dto.InsertPurchaseRequestHistoryData;
import com.material.purchase.enums.PurchaseStatus;
import com.material.purchase.mapper.PurchaseHistoryMapper;
import com.material.purchase.mapper.PurchaseMapper;
import com.material.searchfail.mapper.SearchFailHistoryMapper;
import com.material.user.auth.dto.res.LoginRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.StringUtils;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

import static com.material.common.exception.enums.ExceptionEnum.INVALID_NESTED_BRACES;
import static com.material.common.exception.enums.ExceptionEnum.OVERLAP_MATERIAL_DATA;

@Service
@RequiredArgsConstructor
@Slf4j
public class MaterialDataService {
    private final MaterialMapper materialMapper;
    private final SearchFailHistoryMapper searchFailHistoryMapper;
    private final MaterialRequestMapper materialRequestMapper;
    private final PurchaseMapper purchaseMapper;
    private final MaterialRequestHistoryMapper materialRequestHistoryMapper;
    private final PurchaseHistoryMapper purchaseHistoryMapper;
    private final NotificationService notificationService;
    private final SitePermissionService sitePermissionService;

    @Transactional(readOnly = true)
    public List<GetMaterialDataRes> getMaterialDataRes(PaginationReq paginationReq, List<Long> siteListReqs) {
        return materialMapper.getListMaterialData(paginationReq, siteListReqs);
    }

    @Transactional(readOnly = true)
    public List<GetMaterialDataRes> getMaterialDataExcelRes(List<Long> siteIds) {
        return materialMapper.getListMaterialData(null, siteIds);
    }

    @Transactional
    public GetMaterialDataRes updateMaterialData(LoginRes user, UpdateMaterialDataReq req, Long siteId) {
        // 카테고리 중괄호 문법 검사 (중첩·짝 없는 괄호만 fail, {유사어} 그룹 여러 개는 허용)
        if(!(CategoryValidater.validate(req.getCategory1()) && CategoryValidater.validate(req.getCategory2()) && CategoryValidater.validate(req.getCategory3()))) {
            log.warn("updateMaterialData 업로드 실패 - 에러메시지 : {}, 시간 : {}, req : {}, user : {}, category1 : {}, category2 : {}, category3 : {}", "카테고리 중괄호 문법 오류", LocalDateTime.now(), req, user, req.getCategory1(), req.getCategory2(), req.getCategory3());
            throw new CommonExceptions(INVALID_NESTED_BRACES);
        }

        MaterialCategoryMeta meta = CategoryNormUtil.buildMeta(
                siteId, req.getCategory1(), req.getCategory2(), req.getCategory3()
        );
        if (Boolean.TRUE.equals(materialMapper.existsByCategoryNorm(
                meta.getCategory1Norm(), meta.getCategory2Norm(), meta.getCategory3Norm(),
                siteId, req.getMaterialId()))) {
            log.warn("updateMaterialData 업로드 실패 - 에러메시지 : {}, 시간 : {}, siteId : {}, user : {}, category1 : {}, category2 : {}, category3 : {}", "카테고리 중복", LocalDateTime.now(), siteId, user, req.getCategory1(), req.getCategory2(), req.getCategory3());
            throw new CommonExceptions(OVERLAP_MATERIAL_DATA);
        }
        req.setCategory1Norm(meta.getCategory1Norm());
        req.setCategory2Norm(meta.getCategory2Norm());
        req.setCategory3Norm(meta.getCategory3Norm());
        req.setProductNorm(meta.getProductNorm());
        req.setCategoryHash(meta.getCategoryHash());
        req.setProduct(meta.getProduct());
        materialMapper.updateMaterialData(req, user.getUid(), siteId);
        GetMaterialDataRes res =  materialMapper.getMaterialDateDetail(req.getMaterialId());
        List<Long> updateMaterialRequestList = materialRequestMapper.selectStatusRequest(res.getMaterialId(), MaterialRequestStatus.RETURNED.getStatusCode(), MaterialRequestStatus.REQUEST.getStatusCode());
        List<Long> updatePurchaseRequestList = purchaseMapper.selectStatusRequest(res.getMaterialId(), PurchaseStatus.RETURNED.getStatusCode(), PurchaseStatus.REQUEST.getStatusCode());
        // 미지급으로 변동된 건은 구매/자재 요청에서 반려처리를 해야함 & 알림 요청도 보내야 함
        if(!updateMaterialRequestList.isEmpty()) {
            materialRequestMapper.bulkUpdateStatus(updateMaterialRequestList, MaterialRequestStatus.RETURNED.getStatusCode());
            notificationService.sendNotifications(updateMaterialRequestList, RequestType.MATERIAL_REQUEST.getType(), MaterialRequestStatus.RETURNED.getStatusCode());
        }
        if(!updatePurchaseRequestList.isEmpty()) {
            purchaseMapper.bulkUpdateStatus(updatePurchaseRequestList, PurchaseStatus.RETURNED.getStatusCode());
            notificationService.sendNotifications(updatePurchaseRequestList, RequestType.PURCHASE_REQUEST.getType(), PurchaseStatus.RETURNED.getStatusCode());
        }

        // 히스토리도 추가
        List<InsertMaterialRequestHistoryData> materialRequestHistoryDataList = updateMaterialRequestList.stream()
                        .map(id -> InsertMaterialRequestHistoryData.builder()
                                .materialRequestId(id)
                                .changer(user.getUname())
                                .comment("[자동반려] 지급대상이 아닙니다.")
                                .changerUid(user.getUid())
                                .status(MaterialRequestStatus.RETURNED.getStatusCode())
                                .changeDate(LocalDate.now())
                                .build()).toList();
        List<InsertPurchaseRequestHistoryData> purchaseRequestHistoryDataList = updatePurchaseRequestList.stream()
                        .map(id -> InsertPurchaseRequestHistoryData.builder()
                                .purchaseRequestId(id)
                                .changer(user.getUname())
                                .comment("[자동반려] 지급대상이 아닙니다.")
                                .changerUid(user.getUid())
                                .status(PurchaseStatus.RETURNED.getStatusCode())
                                .changeDate(LocalDate.now())
                                .build()).toList();
        if(!updateMaterialRequestList.isEmpty()) {
            materialRequestHistoryMapper.insertBatchMaterialRequestHistory(materialRequestHistoryDataList);
        }
        if(!updatePurchaseRequestList.isEmpty()) {
            purchaseHistoryMapper.insertBatchPurchaseHistory(purchaseRequestHistoryDataList);
        }
        return res;
    }

    @Transactional(readOnly = true)
    public List<GetCategoryListRes> getCategoryList(GetCategoryListReq req, Long siteId) {
        PreprocessingSearchMaterialData data = PreprocessingSearchMaterialData.builder()
                .category1(Arrays.stream(
                        Optional.ofNullable(preprocessingSearchParameter(req.getCategory1()))
                                .map(c -> c.split(","))
                                .orElse(new String[0])).toList())
                .category2(Arrays.stream(
                        Optional.ofNullable(preprocessingSearchParameter(req.getCategory2()))
                                .map(c -> c.split(","))
                                .orElse(new String[0])).toList())
                .build();
        List<GetCategoryListRes> categoryNamedList = materialMapper.getCategoryList(req, data, siteId);
        Set<String> categorySet = new HashSet<>();
        categoryNamedList.forEach(
                getCategoryListRes -> { // TODO getCategoryListRes에 null이 오면 500에러 남
                    String categoryName = categoryParser(getCategoryListRes.getCategoryName());
                    if(categoryName != null && !categoryName.isBlank()) {
                        categorySet.add(categoryName);
                    }
                }
        );
        return categorySet.stream()
                .map(category -> GetCategoryListRes.builder().categoryName(category).build())
                .toList();
    }

    private String categoryParser(String category) {
        if (category == null || category.isBlank()) {
            return category;
        }

        List<String> result = new ArrayList<>();
        StringBuilder buffer = new StringBuilder();
        boolean inBrace = false;

        for (int i = 0; i < category.length(); i++) {
            char ch = category.charAt(i);

            if (ch == '{') {
                inBrace = true;
                buffer.setLength(0); // 새 그룹 시작
            }
            else if (ch == '}') {
                inBrace = false;
                // {a,b,c} → 첫 값만
                String first = buffer.toString().split(",")[0].trim();
                if (!first.isEmpty()) {
                    result.add(first);
                }
                buffer.setLength(0);
            }
            else if (ch == ',' && !inBrace) {
                String token = buffer.toString().trim();
                if (!token.isEmpty()) {
                    result.add(token);
                }
                buffer.setLength(0);
            }
            else {
                buffer.append(ch);
            }
        }

        // 마지막 토큰
        String last = buffer.toString().trim();
        if (!last.isEmpty()) {
            result.add(last);
        }

        return String.join(",", result);
    }

    @Transactional
    public List<SearchMaterialDataRes> searchWithCategory(SearchMaterialDataReq req, Long siteId, LoginRes user) {
        PreprocessingSearchMaterialData data = PreprocessingSearchMaterialData.builder()
                .productName(req.getProductName())
                .category1(
                        Optional.ofNullable(preprocessingSearchParameter(req.getCategory1()))
                                .map(v -> Arrays.stream(v.split(",")).toList())
                                .orElse(null)
                )
                .category2(
                        Optional.ofNullable(preprocessingSearchParameter(req.getCategory2()))
                                .map(v -> Arrays.stream(v.split(",")).toList())
                                .orElse(null)
                )
                .category3(
                        Optional.ofNullable(preprocessingSearchParameter(req.getCategory3()))
                                .map(v -> Arrays.stream(v.split(",")).toList())
                                .orElse(null)
                )
                .build();
        List<SearchMaterialDataRes> res = materialMapper.searchMaterialData(data, siteId);
        res.forEach(item -> sitePermissionService.maskSearchMaterialData(item, user, siteId));

        //검색 실패(목록에 없을 때 검색 실패 로그에 기록)
//        if(res.isEmpty() && req.getProductName() != null) {
//            searchFailHistoryMapper.insertFailHistory(req.getProductName(), siteId, user);
//        }

        return res;
    }

    private String preprocessingSearchParameter(String parameter) {
        if(parameter == null) {
            return null;
        }
        return parameter
                .trim()
                .replace("(", "")
                .replace(")", "")
                .replace("{", "")
                .replace("}","");
    }

    @Transactional(readOnly = true)
    public List<GetMaterialDataLatestUpdateHistoryRes> getMaterialDataLatestUpdateHistory(Long siteId) {
        return materialMapper.getMaterialDataLatestUpdateHistory(siteId);
    }

//    @Transactional
//    public String updateProduct() {
//        List<SourceRaw> rows = materialMapper.selectAll();
//        List<UpdateItem> updateItems = rows.stream()
//                .map(r -> new UpdateItem(r.getId(), CategoryParser.buildCategoryPipe(r.getCategory1(), r.getCategory2(), r.getCategory3())))
//                .toList();
//        for(UpdateItem it : updateItems) {
//            materialMapper.updateProductCol(it);
//        }
//        return "성공";
//    }

    @Transactional(readOnly = true)
    public List<SearchCategoryRes> searchCategory(LoginRes user, SearchMaterialDataCategoryReq req, Long siteId) {
        List<SearchCategoryRes> resList = materialMapper.selectCategory(req, siteId);
        if(resList.isEmpty() && req.getSearchFail() && !StringUtils.isBlank(req.getKeyword()) && req.getCategoryIndex() == 1) {
            searchFailHistoryMapper.insertFailHistory(req.getKeyword(), siteId, user);
        }
        return resList;
    }

    @Transactional(readOnly = true)
    public List<SearchMaterialDataRes> searchMaterialData(LoginRes user, SearchMaterialDataReq req, Long siteId) {
        List<SearchMaterialDataRes> resList = materialMapper.searchWithProduct(
                req,
                req.getCategory1(),
                req.getCategory2(),
                req.getCategory3(),
                siteId
        );
        if(resList.isEmpty() && req.getSearchFail() && !StringUtils.isBlank(req.getKeyword())) {
            searchFailHistoryMapper.insertFailHistory(req.getKeyword(), siteId, user);
        }
        resList.forEach(item -> sitePermissionService.maskSearchMaterialData(item, user, siteId));
        return resList;
    }

    @Transactional(readOnly = true)
    public GetMaterialDataRes getMaterialDataDetail(Long materialId, Long siteId) {
        return materialMapper.getMaterialDataDetail(materialId, siteId);
    }

    @Transactional(readOnly = true)
    public GetMaterialDataRes getMaterialDataDetail(LoginRes user, Long materialId, Long siteId) {
        GetMaterialDataRes res = materialMapper.getMaterialDataDetail(materialId, siteId);
        if (res != null && !sitePermissionService.getEffectivePermissions(user, siteId).isViewPrice()) {
            res.setUnitPrice(SitePermissionService.NO_PERMISSION);
        }
        return res;
    }

//    @Transactional
//    public String updateMaterialRequestCategory() {
//        List<SourceRaw> rows = materialRequestMapper.selectAll();
//        List<UpdateCategory> updateCategories = rows.stream()
//                .map(r -> new UpdateCategory(r.getId(), CategoryParser.parseCategory(r.getCategory1()), CategoryParser.parseCategory(r.getCategory2()), CategoryParser.parseCategory(r.getCategory3())))
//                .toList();
//        for(UpdateCategory uc : updateCategories) {
//            materialRequestMapper.updateCategory(uc);
//        }
//        return "성공";
//    }

//    @Transactional
//    public String updatePurchaseRequestCategory() {
//        List<SourceRaw> rows = purchaseMapper.selectAll();
//        List<UpdateCategory> updateCategories = rows.stream()
//                .map(r -> new UpdateCategory(r.getId(), CategoryParser.parseCategory(r.getCategory1()), CategoryParser.parseCategory(r.getCategory2()), CategoryParser.parseCategory(r.getCategory3())))
//                .toList();
//        for(UpdateCategory uc : updateCategories) {
//            purchaseMapper.updateCategory(uc);
//        }
//        return "성공";
//    }

//    @Transactional
//    public String updateCategory() {
//        materialRequestMapper.updateCategoryWhenProductIsNotNull();
//        purchaseMapper.updateCategoryWhenProductIsNotNull();
//        return "성공";
//    }
}
