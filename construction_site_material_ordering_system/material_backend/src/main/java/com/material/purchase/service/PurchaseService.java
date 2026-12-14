package com.material.purchase.service;

import com.material.common.permission.SitePermissionService;
import com.material.common.exception.CommonExceptions;
import com.material.common.parser.CategorySnapshotHelper;
import com.material.common.parser.CategoryNormUtil;
import com.material.common.parser.CategoryParser;
import com.material.common.util.RequestTeamResolver;
import com.material.common.validation.CategoryValidater;
import com.material.material.dto.InsertNewMaterialData;
import com.material.material.dto.MaterialCategoryMeta;
import com.material.material.dto.res.GetMaterialDataRes;
import com.material.material.mapper.MaterialMapper;
import com.material.notification.dto.req.SendNotificationReq;
import com.material.notification.enums.RequestType;
import com.material.notification.service.NotificationService;
import com.material.purchase.dto.InsertPurchaseRequestHistoryData;
import com.material.purchase.dto.page.GetPurchaseRequestDataResWithPage;
import com.material.purchase.dto.req.*;
import com.material.purchase.dto.res.*;
import com.material.purchase.mapper.PurchaseHistoryMapper;
import com.material.purchase.mapper.PurchaseMapper;
import com.material.user.auth.dto.res.LoginRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;

import static com.material.common.exception.enums.ExceptionEnum.*;
import static com.material.purchase.enums.PurchaseStatus.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class PurchaseService {
    private final PurchaseMapper purchaseMapper;
    private final PurchaseHistoryMapper purchaseHistoryMapper;
    private final MaterialMapper materialMapper;
    private final NotificationService notificationService;
    private final SitePermissionService sitePermissionService;
    private final RequestTeamResolver requestTeamResolver;

    @Transactional(readOnly = true)
    public GetPurchaseRequestDataResWithPage<GetPurchaseRequestDataRes> getPurchaseRequestDataResList(GetPurchaseRequestDataReq getPurchaseRequestDataReq, List<Long> siteIds, LoginRes user) {
        Integer totalCount = purchaseMapper.getPurchaseRequestListCount(getPurchaseRequestDataReq, siteIds);
        List<GetPurchaseRequestDataRes> res = purchaseMapper.getPurchaseRequestList(getPurchaseRequestDataReq, siteIds);
        res.forEach(item -> sitePermissionService.maskPurchaseListItem(item, user));
        return GetPurchaseRequestDataResWithPage.<GetPurchaseRequestDataRes>pageBuilder()
                .res(res)
                .totalCount(totalCount)
                .build();

    }

    @Transactional(readOnly = true)
    public GetOrderedMaterialTotalPriceRes getOrderedMaterialTotalPrice(List<Long> siteIds, LoginRes user) {
        GetOrderedMaterialTotalPriceRes res = purchaseMapper.getOrderedMaterialTotalPrice(siteIds);
        sitePermissionService.maskPurchaseTotalPrice(res, user, siteIds);
        return res;
    }

    @Transactional(readOnly = true)
    public List<GetPurchaseRequestDataRes> getDownloadPurchaseRequestDataList(GetDownloadPurchaseRequestDataReq getDownloadPurchaseRequestDataReq, List<Long> siteIds, LoginRes user) {
        List<GetPurchaseRequestDataRes> res = purchaseMapper.getDownloadPurchaseRequestDataList(getDownloadPurchaseRequestDataReq, siteIds);
        res.forEach(item -> sitePermissionService.maskPurchaseListItem(item, user));
        return res;
    }

    @Transactional(readOnly = true)
    public List<GetPurchaseRequestHistoryRes> getPurchaseRequestHistory(Long id) {
        return purchaseMapper.getPurchaseRequestHistory(id);
    }

    @Transactional(readOnly = true)
    public GetPurchaseRequestDetailRes getPurchaseRequestDetail(Long id, LoginRes user) {
        GetPurchaseRequestDetailRes res = purchaseMapper.getPurchaseRequestDetail(id);
        sitePermissionService.maskPurchaseDetail(res, user, id);
        return res;
    }

    @Transactional
    public PaymentCompleteRes paymentComplete(Long id, UpdatePurchaseStatusReq req, LoginRes user) {
        Long requestQuantity = purchaseMapper.getQuantity(id);
        req.setStatus(PAYMENT.getStatusCode());
        purchaseMapper.updateStatus(id, req, null);
        purchaseMapper.updateQuantity(id, req);
        InsertPurchaseRequestHistoryData historyData = InsertPurchaseRequestHistoryData.builder()
                .purchaseRequestId(id)
                .changer(user.getUname())
                .changeDate(LocalDate.now())
                .comment(req.getComment())
                .status(PAYMENT.getStatusCode())
                .changerUid(user.getUid())
                .build();
        purchaseHistoryMapper.insertPurchaseHistory(historyData);
        return PaymentCompleteRes.builder()
                .difference(req.getQuantity() - requestQuantity)
                .build();
    }

    private static final Long UNPAID_SUPPLY_TYPE_ID = 2L;
    private static final String AUTO_REJECT_COMMENT = "[자동반려] 지급대상이 아닙니다.";

    @Transactional
    public List<PurchaseRequestListReq> purchaseRequest(List<PurchaseRequestListReq> purchaseRequestListReqList, LoginRes user) {
        for(PurchaseRequestListReq req : purchaseRequestListReqList) {
            String resolvedTeam = requestTeamResolver.resolve(user, req.getSiteId(), req.getRequestTeam());
            if (resolvedTeam.isEmpty()) {
                log.warn("purchaseRequest 에러 - 요청팀 없음 user : {}, siteId : {}, clientRequestTeam : {}",
                        user.getUid(), req.getSiteId(), req.getRequestTeam());
                throw new CommonExceptions(MISSING_REQUIRED_FIELD);
            }
            if (!resolvedTeam.equals(req.getRequestTeam())) {
                log.info("purchaseRequest 요청팀 서버 보정 user : {}, siteId : {}, client : {}, resolved : {}",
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
                    log.warn("purchaseRequest 에러 - 중괄호 중첩 , user : {}, category1 : {}, category2 : {}, category3 : {}", user, req.getCategory1(), req.getCategory2(), req.getCategory3());
                    throw new CommonExceptions(INVALID_NESTED_BRACES);
                }
                MaterialCategoryMeta meta = CategoryNormUtil.buildMeta(
                        req.getSiteId(), req.getCategory1(), req.getCategory2(), req.getCategory3()
                );
                if (Boolean.TRUE.equals(materialMapper.existsByCategoryNorm(
                        meta.getCategory1Norm(), meta.getCategory2Norm(), meta.getCategory3Norm(),
                        req.getSiteId(), req.getMaterialId()))) {
                    log.warn("purchaseRequest 에러 - 카테고리 중복, user : {}, category1 : {}, category2 : {}, category3 : {}", user, req.getCategory1(), req.getCategory2(), req.getCategory3());
                    throw new CommonExceptions(OVERLAP_MATERIAL_DATA);
                }
                InsertNewMaterialData newMaterialData = InsertNewMaterialData.builder()
                        .category1(req.getCategory1())
                        .category2(req.getCategory2())
                        .category3(req.getCategory3())
                        .productName(req.getProductName())
                        .unit(req.getUnit())
                        .product(meta.getProduct())
                        .category1Norm(meta.getCategory1Norm())
                        .category2Norm(meta.getCategory2Norm())
                        .category3Norm(meta.getCategory3Norm())
                        .productNorm(meta.getProductNorm())
                        .categoryHash(meta.getCategoryHash())
                        .build();
                materialMapper.insertNewMaterialData(newMaterialData, req.getSiteId(), user.getUid());
                req.setMaterialId(newMaterialData.getMaterialId());
            }
            CategorySnapshotHelper.applyBeforePersist(req);
            purchaseMapper.insertPurchaseRequestList(req, user);
            if (shouldAutoReject) {
                UpdatePurchaseStatusReq statusReq = new UpdatePurchaseStatusReq();
                statusReq.setStatus(RETURNED.getStatusCode());
                purchaseMapper.updateStatus(req.getPurchaseId(), statusReq, null);
            }
            InsertPurchaseRequestHistoryData historyData = InsertPurchaseRequestHistoryData.builder()
                    .purchaseRequestId(req.getPurchaseId())
                    .changer(user.getUname())
                    .changeDate(LocalDate.now())
                    .comment(shouldAutoReject ? AUTO_REJECT_COMMENT : req.getComment())
                    .status(shouldAutoReject ? RETURNED.getStatusCode() : REQUEST.getStatusCode())
                    .changerUid(user.getUid())
                    .build();
            purchaseHistoryMapper.insertPurchaseHistory(historyData);
            if (shouldAutoReject) {
                GetPurchaseRequestDetailRes purchaseRequestDetail = purchaseMapper.getPurchaseRequestDetail(req.getPurchaseId());
                if (purchaseRequestDetail.getRequesterUid() != null) {
                    SendNotificationReq sendNotificationReq = SendNotificationReq.builder()
                            .requestType(RequestType.PURCHASE_REQUEST.getType())
                            .receiverUid(purchaseRequestDetail.getRequesterUid())
                            .requestId(req.getPurchaseId())
                            .status(RETURNED.getStatusCode())
                            .build();
                    notificationService.sendNotification(sendNotificationReq);
                }
            }
        }
        return purchaseRequestListReqList;
    }

    private boolean isUnpaidMaterial(Long materialId) {
        return UNPAID_SUPPLY_TYPE_ID.equals(materialMapper.getSupplyTypeId(materialId));
    }

    @Transactional
    public GetPurchaseRequestDetailRes purchaseCancel(Long id, LoginRes user, UpdatePurchaseStatusReq req) {
        req.setStatus(CANCEL.getStatusCode());
//        Long status = purchaseMapper.getStatus(id);
        // 발주 완료면 취소 안됨
//        if(status == 2) {
//            throw new CommonExceptions(ALREADY_STATUS_IS_ORDER_COMPLETED);
//        }
//        if(!Objects.equals(purchaseMapper.getPurchaseRequestDetail(id).getRequesterUid(), user.getUid())) {
//            log.warn("purchaseCancel 에러 - 에러 메시지 : {}, 시간 : {}, req : {}, user :{}, id: {}", DO_NOT_UPDATE_ANOTHER_PURCHASE_REQUEST.getMessage(), LocalDateTime.now(), req, user, id);
//            throw new CommonExceptions(DO_NOT_UPDATE_ANOTHER_PURCHASE_REQUEST);
//        }
        purchaseMapper.updateStatus(id, req, null);
        InsertPurchaseRequestHistoryData historyData = InsertPurchaseRequestHistoryData.builder()
                .purchaseRequestId(id)
                .changer(user.getUname())
                .changeDate(LocalDate.now())
                .comment(req.getComment())
                .status(CANCEL.getStatusCode())
                .changerUid(user.getUid())
                .build();
        purchaseHistoryMapper.insertPurchaseHistory(historyData);
        GetPurchaseRequestDetailRes purchaseRequestDetail = purchaseMapper.getPurchaseRequestDetail(id);
        //알림 전송
        if(purchaseRequestDetail.getRequesterUid() != null) {
            SendNotificationReq sendNotificationReq = SendNotificationReq.builder()
                    .requestType(RequestType.PURCHASE_REQUEST.getType())
                    .receiverUid(purchaseRequestDetail.getRequesterUid())
                    .requestId(id)
                    .status(CANCEL.getStatusCode())
                    .build();
            notificationService.sendNotification(sendNotificationReq);
        }
        return purchaseRequestDetail;
    }

    @Transactional
    public GetPurchaseRequestDetailRes purchaseReturned(Long id, LoginRes user, UpdatePurchaseStatusReq req) {
        req.setStatus(RETURNED.getStatusCode());
        purchaseMapper.updateStatus(id, req, null);
        InsertPurchaseRequestHistoryData historyData = InsertPurchaseRequestHistoryData.builder()
                .purchaseRequestId(id)
                .changer(user.getUname())
                .changeDate(LocalDate.now())
                .comment(req.getComment())
                .status(RETURNED.getStatusCode())
                .changerUid(user.getUid())
                .build();
        purchaseHistoryMapper.insertPurchaseHistory(historyData);
        GetPurchaseRequestDetailRes purchaseRequestDetail = purchaseMapper.getPurchaseRequestDetail(id);
        //알림 전송
        if(purchaseRequestDetail.getRequesterUid() != null) {
            SendNotificationReq sendNotificationReq = SendNotificationReq.builder()
                    .requestType(RequestType.PURCHASE_REQUEST.getType())
                    .receiverUid(purchaseRequestDetail.getRequesterUid())
                    .requestId(id)
                    .status(RETURNED.getStatusCode())
                    .build();
            notificationService.sendNotification(sendNotificationReq);
        }
        return purchaseRequestDetail;
    }

    @Transactional
    public GetPurchaseRequestDetailRes purchaseOrdered(Long id, LoginRes user, UpdatePurchaseStatusReq req) {
        req.setStatus(ORDERED.getStatusCode());
        purchaseMapper.updateStatus(id, req, null);
        purchaseMapper.updateDueDate(id, req);
        InsertPurchaseRequestHistoryData historyData = InsertPurchaseRequestHistoryData.builder()
                .purchaseRequestId(id)
                .changer(user.getUname())
                .changeDate(LocalDate.now())
                .comment(req.getComment())
                .status(req.getStatus())
                .changerUid(user.getUid())
                .build();
        purchaseHistoryMapper.insertPurchaseHistory(historyData);
        return purchaseMapper.getPurchaseRequestDetail(id);
    }

    @Transactional
    public GetPurchaseRequestDetailRes patchPurchaseRequest(PatchPurchaseReq patchPurchaseReq, Long id, LoginRes user) {
        purchaseMapper.updatePurchaseRequest(patchPurchaseReq, id);
        return getPurchaseRequestDetail(id, user);
    }

    @Transactional
    public GetPurchaseRequestDetailRes changePurchaseProduct(ChangePurchaseMaterialReq changePurchaseMaterialReq, Long id, LoginRes user) {
        // 갑자기 다른 현장의 품목으로 바꾸려고 시도한다면 에러 발생
        if(!Objects.equals(materialMapper.getSiteId(changePurchaseMaterialReq.getMaterialId()),purchaseMapper.getMaterialSiteId(id))) {
            log.warn("changePurchaseProduct 에러 - 에러 메시지 : {}, 시간 : {}, req : {}, id : {}", DO_NOT_CHANGE_OTHER_SITE_MATERIAL.getMessage(), LocalDateTime.now(), changePurchaseMaterialReq, id);
            throw new CommonExceptions(DO_NOT_CHANGE_OTHER_SITE_MATERIAL);
        }
        purchaseMapper.syncLastHistoryDateBeforeUpdate(id);
        purchaseMapper.updateMaterialId(changePurchaseMaterialReq, id, user);
        GetMaterialDataRes res = materialMapper.getMaterialDateDetail(changePurchaseMaterialReq.getMaterialId());
        purchaseMapper.syncLastHistoryDateAfterUpdate(id);
        purchaseMapper.syncMaterial(id, CategoryParser.parseCategory(res.getCategory1()), CategoryParser.parseCategory(res.getCategory2()), CategoryParser.parseCategory(res.getCategory3()));
        return purchaseMapper.getPurchaseRequestDetail(id);
    }

    @Transactional
    public GetPurchaseRequestDetailRes retryPurchase(Long id, LoginRes user, UpdatePurchaseStatusReq req) {
        req.setStatus(REQUEST.getStatusCode());
        purchaseMapper.updateStatus(id, req, null);
        purchaseMapper.updateQuantity(id, req);
        InsertPurchaseRequestHistoryData historyData = InsertPurchaseRequestHistoryData.builder()
                .purchaseRequestId(id)
                .changer(user.getUname())
                .changeDate(LocalDate.now())
                .comment(req.getComment())
                .status(REQUEST.getStatusCode())
                .changerUid(user.getUid())
                .build();
        purchaseHistoryMapper.insertPurchaseHistory(historyData);
        return purchaseMapper.getPurchaseRequestDetail(id);
    }

    @Transactional(readOnly = true)
    public GetPurchaseRequestDataResWithPage<GetPurchaseRequestDataRes> searchPurchaseRequest(List<Long> ids, SearchPurchaseRequestReq req, LoginRes user) {

        if(req.getCategoryOption() == false && req.getRequesterOption() == false && req.getQuantityOption() == false && req.getAmountOption() == false) {
            log.warn("searchPurchaseRequest 에러 - 에러메시지 : {}[적어도 한 파라미터는 true여야 합니다.], 시간 : {}, req : {}, ids : {}", INVALID_PARAMETER.getMessage(), LocalDateTime.now(), req, ids);
            throw new CommonExceptions(INVALID_PARAMETER);
        }
        Integer totalCount = purchaseMapper.getSearchPurchaseRequestCount(ids, req);
        List<GetPurchaseRequestDataRes> res = purchaseMapper.searchPurchaseRequest(ids, req);
        res.forEach(item -> sitePermissionService.maskPurchaseListItem(item, user));

        return GetPurchaseRequestDataResWithPage.<GetPurchaseRequestDataRes>pageBuilder()
                .res(res)
                .totalCount(totalCount)
                .build();
    }
}
