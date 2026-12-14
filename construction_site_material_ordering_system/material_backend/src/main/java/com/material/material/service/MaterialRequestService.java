package com.material.material.service;

import com.material.common.permission.SitePermissionService;
import com.material.common.exception.CommonExceptions;
import com.material.common.parser.CategorySnapshotHelper;
import com.material.common.parser.CategoryNormUtil;
import com.material.common.parser.CategoryParser;
import com.material.common.util.RequestTeamResolver;
import com.material.common.validation.CategoryValidater;
import com.material.material.dto.InsertMaterialRequestHistoryData;
import com.material.material.dto.InsertNewMaterialData;
import com.material.material.dto.MaterialCategoryMeta;
import com.material.material.dto.page.GetMaterialRequestResWithPage;
import com.material.material.dto.req.*;
import com.material.material.dto.res.*;
import com.material.material.enums.MaterialRequestStatus;
import com.material.material.mapper.MaterialMapper;
import com.material.material.mapper.MaterialRequestHistoryMapper;
import com.material.material.mapper.MaterialRequestMapper;
import com.material.notification.dto.req.SendNotificationReq;
import com.material.notification.enums.RequestType;
import com.material.notification.service.NotificationService;
import com.material.user.auth.dto.res.LoginRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Objects;

import static com.material.common.exception.enums.ExceptionEnum.*;
import static com.material.material.enums.MaterialRequestStatus.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class MaterialRequestService {
    private final MaterialRequestMapper materialRequestMapper;
    private final MaterialRequestHistoryMapper materialRequestHistoryMapper;
    private final MaterialMapper materialMapper;
    private final NotificationService notificationService;
    private final SitePermissionService sitePermissionService;
    private final RequestTeamResolver requestTeamResolver;

    @Transactional(readOnly = true)
    public GetMaterialRequestResWithPage<GetMaterialRequestRes> getMaterialRequest(GetMaterialRequestReq getMaterialRequestReq, List<Long> siteIds, LoginRes user) {
        Integer totalCount = materialRequestMapper.getMaterialRequestCount(getMaterialRequestReq, siteIds);
        List<GetMaterialRequestRes> res = materialRequestMapper.getMaterialRequestList(getMaterialRequestReq, siteIds);
        res.forEach(item -> sitePermissionService.maskMaterialRequestListItem(item, user));
        return GetMaterialRequestResWithPage.<GetMaterialRequestRes>pageBuilder()
                .res(res)
                .totalCount(totalCount)
                .build();
    }

    @Transactional(readOnly = true)
    public GetMaterialRequestTotalPriceRes getMaterialRequestTotalPrice(List<Long> siteIds, LoginRes user) {
        GetMaterialRequestTotalPriceRes res = materialRequestMapper.getMaterialRequestTotalPrice(siteIds);
        sitePermissionService.maskMaterialRequestTotalPrice(res, user, siteIds);
        return res;
    }

    @Transactional(readOnly = true)
    public List<GetMaterialRequestHistoryRes> getMaterialRequestHistory(Long id) {
        return materialRequestMapper.getMaterialRequestHistory(id);
    }

    @Transactional(readOnly = true)
    public GetMaterialRequestDetailRes getMaterialRequestDetail(Long id, LoginRes user) {
        GetMaterialRequestDetailRes res = materialRequestMapper.getMaterialRequestDetail(id);
        sitePermissionService.maskMaterialRequestDetail(res, user, id);
        return res;
    }

    @Transactional
    public MaterialRequestPaymentCompleteRes paymentComplete(UpdateMaterialRequestStatusReq req, Long id, LoginRes user) {
        Long requestQuantity = materialRequestMapper.getQuantity(id);
        Long shortenQuantity = requestQuantity - req.getQuantity();
        req.setShortenQuantity(shortenQuantity);
        req.setStatus(PAYMENT.getStatusCode());
        log.info("req.status = {}", req.getStatus());
        materialRequestMapper.updateStatus(id, req);
        InsertMaterialRequestHistoryData historyData = InsertMaterialRequestHistoryData.builder()
                .materialRequestId(id)
                .changer(user.getUname())
                .changeDate(LocalDate.now())
                .comment(req.getComment())
                .status(PAYMENT.getStatusCode())
                .changerUid(user.getUid())
                .build();
        materialRequestHistoryMapper.insertMaterialRequestHistory(historyData);
        return MaterialRequestPaymentCompleteRes.builder()
                .difference(req.getQuantity() - requestQuantity)
                .build();
    }

    @Transactional
    public GetMaterialRequestDetailRes requestCancel(UpdateMaterialRequestStatusReq req, LoginRes user, Long id) {
        req.setStatus(CANCEL.getStatusCode());
        materialRequestMapper.updateStatus(id, req);
        InsertMaterialRequestHistoryData historyData = InsertMaterialRequestHistoryData.builder()
                .materialRequestId(id)
                .changer(user.getUname())
                .changeDate(LocalDate.now())
                .comment(req.getComment())
                .status(CANCEL.getStatusCode())
                .changerUid(user.getUid())
                .build();
        materialRequestHistoryMapper.insertMaterialRequestHistory(historyData);
        GetMaterialRequestDetailRes materialRequestDetail = materialRequestMapper.getMaterialRequestDetail(id);
        //알림 전송
        if(materialRequestDetail.getRequesterUid() != null) {
            SendNotificationReq sendNotificationReq = SendNotificationReq.builder()
                    .requestType(RequestType.MATERIAL_REQUEST.getType())
                    .receiverUid(materialRequestDetail.getRequesterUid())
                    .requestId(id)
                    .status(CANCEL.getStatusCode())
                    .build();
            notificationService.sendNotification(sendNotificationReq);
        }
        return materialRequestDetail;
    }

    @Transactional
    public GetMaterialRequestDetailRes returnedRequest(UpdateMaterialRequestStatusReq req, LoginRes user, Long id) {
        req.setStatus(RETURNED.getStatusCode());
        materialRequestMapper.updateStatus(id, req);
        InsertMaterialRequestHistoryData historyData = InsertMaterialRequestHistoryData.builder()
                .materialRequestId(id)
                .changer(user.getUname())
                .changeDate(LocalDate.now())
                .comment(req.getComment())
                .status(RETURNED.getStatusCode())
                .changerUid(user.getUid())
                .build();
        materialRequestHistoryMapper.insertMaterialRequestHistory(historyData);
        GetMaterialRequestDetailRes materialRequestDetail = materialRequestMapper.getMaterialRequestDetail(id);
        //알림 전송
        if(materialRequestDetail.getRequesterUid() != null) {
            SendNotificationReq sendNotificationReq = SendNotificationReq.builder()
                    .requestType(RequestType.MATERIAL_REQUEST.getType())
                    .receiverUid(materialRequestDetail.getRequesterUid())
                    .requestId(id)
                    .status(RETURNED.getStatusCode())
                    .build();
            notificationService.sendNotification(sendNotificationReq);
        }
        return materialRequestDetail;
    }

    @Transactional
    public GetMaterialRequestDetailRes retryRequest(UpdateMaterialRequestStatusReq req, LoginRes user, Long id) {
        req.setStatus(REQUEST.getStatusCode());
        Long quantity = req.getQuantity();
        if (quantity == null) {
            quantity = materialRequestMapper.getQuantity(id);
            req.setQuantity(quantity);
        }
        if (quantity == null) {
            log.warn("retryRequest 에러 - quantity null, user : {}, id : {}", user, id);
            throw new CommonExceptions(INVALID_PARAMETER);
        }
        materialRequestMapper.updateQuantity(id, quantity);
        materialRequestMapper.updateStatus(id, req);
        InsertMaterialRequestHistoryData historyData = InsertMaterialRequestHistoryData.builder()
                .materialRequestId(id)
                .changer(user.getUname())
                .changeDate(LocalDate.now())
                .comment(req.getComment())
                .status(REQUEST.getStatusCode())
                .changerUid(user.getUid())
                .build();
        materialRequestHistoryMapper.insertMaterialRequestHistory(historyData);
        return materialRequestMapper.getMaterialRequestDetail(id);
    }

    @Transactional
    public GetMaterialRequestDetailRes patchMaterialRequest(PatchMaterialRequestReq patchMaterialRequestReq, Long id, LoginRes user) {
        materialRequestMapper.updateMaterialRequest(patchMaterialRequestReq, id);
        return getMaterialRequestDetail(id, user);
    }

    @Transactional
    public GetMaterialRequestDetailRes changeMaterial(ChangeMaterialReq changeMaterialReq, Long id, LoginRes user) {
        // 갑자기 다른 현장의 품목으로 바꾸려고 시도한다면 에러 발생
        if(!Objects.equals(materialMapper.getSiteId(changeMaterialReq.getMaterialId()), materialRequestMapper.getMaterialSiteId(id))) {
            throw new CommonExceptions(DO_NOT_CHANGE_OTHER_SITE_MATERIAL);
        }
        materialRequestMapper.syncLastHistoryDateBeforeUpdate(id);
        materialRequestMapper.updateMaterialId(changeMaterialReq, id, user);
        GetMaterialDataRes res = materialMapper.getMaterialDateDetail(changeMaterialReq.getMaterialId());
        materialRequestMapper.syncLastHistoryDateAfterUpdate(id);
        materialRequestMapper.syncMaterial(
                id,
                CategoryParser.parseCategory(res.getCategory1()),
                CategoryParser.parseCategory(res.getCategory2()),
                CategoryParser.parseCategory(res.getCategory3()));
        return materialRequestMapper.getMaterialRequestDetail(id);
    }

    private static final Long UNPAID_SUPPLY_TYPE_ID = 2L;
    private static final String AUTO_REJECT_COMMENT = "[자동반려] 지급대상이 아닙니다.";

    @Transactional
    public List<RequestMaterialListReq> requestMaterialList(List<RequestMaterialListReq> requestMaterialListReqs, LoginRes user) {
        for(RequestMaterialListReq req : requestMaterialListReqs) {
            String resolvedTeam = requestTeamResolver.resolve(user, req.getSiteId(), req.getRequestTeam());
            if (resolvedTeam.isEmpty()) {
                log.warn("requestMaterialList 에러 - 요청팀 없음 user : {}, siteId : {}, clientRequestTeam : {}",
                        user.getUid(), req.getSiteId(), req.getRequestTeam());
                throw new CommonExceptions(MISSING_REQUIRED_FIELD);
            }
            if (!resolvedTeam.equals(req.getRequestTeam())) {
                log.info("requestMaterialList 요청팀 서버 보정 user : {}, siteId : {}, client : {}, resolved : {}",
                        user.getUid(), req.getSiteId(), req.getRequestTeam(), resolvedTeam);
            }
            req.setRequestTeam(resolvedTeam);

            boolean isNewMaterial = req.getMaterialId() == null;
            boolean shouldAutoReject = !isNewMaterial && isUnpaidMaterial(req.getMaterialId());
            if(req.getMaterialId() == null) {
                if(req.getCategory1().isBlank() || req.getProductName().isBlank() || req.getUnit().isBlank()) {
                    log.warn("requestMaterialList 에러 - 필수 값 누락(카테고리1, 품명, 단위), user : {}, req : {}", user, req);
                    throw new CommonExceptions(MISSING_REQUIRED_FIELD);
                }
                if(!(CategoryValidater.validate(req.getCategory1()) && CategoryValidater.validate(req.getCategory2()) && CategoryValidater.validate(req.getCategory3()))) {
                    log.warn("requestMaterialList 에러 - 중괄호 중첩 , user : {}, category1 : {}, category2 : {}, category3 : {}", user, req.getCategory1(), req.getCategory2(), req.getCategory3());
                    throw new CommonExceptions(INVALID_NESTED_BRACES);
                }
                MaterialCategoryMeta meta = CategoryNormUtil.buildMeta(
                        req.getSiteId(), req.getCategory1(), req.getCategory2(), req.getCategory3()
                );
                if (Boolean.TRUE.equals(materialMapper.existsByCategoryNorm(
                        meta.getCategory1Norm(), meta.getCategory2Norm(), meta.getCategory3Norm(),
                        req.getSiteId(), req.getMaterialId()))) {
                    log.warn("requestMaterialList 에러 - 카테고리 중복, user : {}, category1 : {}, category2 : {}, category3 : {}", user, req.getCategory1(), req.getCategory2(), req.getCategory3());
                    throw new CommonExceptions(OVERLAP_MATERIAL_DATA);
                }
                InsertNewMaterialData newMaterialData = InsertNewMaterialData.builder()
                        .category1(req.getCategory1())
                        .category2(req.getCategory2())
                        .category3(req.getCategory3())
                        .productName(req.getProductName())
                        .product(meta.getProduct())
                        .category1Norm(meta.getCategory1Norm())
                        .category2Norm(meta.getCategory2Norm())
                        .category3Norm(meta.getCategory3Norm())
                        .productNorm(meta.getProductNorm())
                        .categoryHash(meta.getCategoryHash())
                        .unit(req.getUnit())
                        .build();
                materialMapper.insertNewMaterialData(newMaterialData, req.getSiteId(), user.getUid());
                req.setMaterialId(newMaterialData.getMaterialId());
            }
            CategorySnapshotHelper.applyBeforePersist(req);
            materialRequestMapper.insertMaterialRequestList(req, user);
            if (shouldAutoReject) {
                UpdateMaterialRequestStatusReq statusReq = new UpdateMaterialRequestStatusReq();
                statusReq.setStatus(RETURNED.getStatusCode());
                materialRequestMapper.updateStatus(req.getRequestId(), statusReq);
            }
            InsertMaterialRequestHistoryData historyData = InsertMaterialRequestHistoryData.builder()
                    .materialRequestId(req.getRequestId())
                    .changer(user.getUname())
                    .changeDate(LocalDate.now())
                    .comment(shouldAutoReject ? AUTO_REJECT_COMMENT : "")
                    .status(shouldAutoReject ? RETURNED.getStatusCode() : REQUEST.getStatusCode())
                    .changerUid(user.getUid())
                    .build();
            materialRequestHistoryMapper.insertMaterialRequestHistory(historyData);
            if (shouldAutoReject) {
                GetMaterialRequestDetailRes materialRequestDetail = materialRequestMapper.getMaterialRequestDetail(req.getRequestId());
                if (materialRequestDetail.getRequesterUid() != null) {
                    SendNotificationReq sendNotificationReq = SendNotificationReq.builder()
                            .requestType(RequestType.MATERIAL_REQUEST.getType())
                            .receiverUid(materialRequestDetail.getRequesterUid())
                            .requestId(req.getRequestId())
                            .status(RETURNED.getStatusCode())
                            .build();
                    notificationService.sendNotification(sendNotificationReq);
                }
            }
        }
        return requestMaterialListReqs;
    }

    private boolean isUnpaidMaterial(Long materialId) {
        return UNPAID_SUPPLY_TYPE_ID.equals(materialMapper.getSupplyTypeId(materialId));
    }

    @Transactional(readOnly = true)
    public List<GetMaterialRequestRes> getDownloadMaterialRequestDataList(GetDownloadMaterialRequestDataReq getDownloadPurchaseRequestDataReq, List<Long> siteIds, LoginRes user) {
        List<GetMaterialRequestRes> res = materialRequestMapper.getDownloadMaterialRequestDataList(getDownloadPurchaseRequestDataReq, siteIds);
        res.forEach(item -> sitePermissionService.maskMaterialRequestListItem(item, user));
        return res;
    }

    @Transactional(readOnly = true)
    public GetMaterialRequestResWithPage<GetMaterialRequestRes> searchMaterialRequest(LoginRes user, List<Long> siteIds, SearchMaterialRequestReq req) {
        if(req.getCategoryOption() == false && req.getRequesterOption() == false && req.getQuantityOption() == false && req.getAmountOption() == false) {
            log.warn("자재 요청 내역 검색 (품목 명, 요청팀, 상태 로 검색) - (lv2 ~ lv5, 해당 현장에 속해야함) 에러 - user : {}, errorMessage : {}", user.getUid(), "모든 검색 옵션(category, requester, quantity, amount)이 false 입니다.");
            throw new CommonExceptions(INVALID_PARAMETER);
        }
        Integer totalCount = materialRequestMapper.getSearchMaterialRequestCount(req, siteIds);
        List<GetMaterialRequestRes> res = materialRequestMapper.searchMaterialRequest(siteIds, req);
        res.forEach(item -> sitePermissionService.maskMaterialRequestListItem(item, user));
        return GetMaterialRequestResWithPage.<GetMaterialRequestRes>pageBuilder()
                .totalCount(totalCount)
                .res(res)
                .build();
    }
}
