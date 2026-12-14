package com.healingsam.angeljournal.user.domain.bang1004;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class G5ShopItem {

    private String itId;
    private String caId;
    private String caId2;
    private String caId3;
    private String caId4;
    private String caId5;
    private String caId6;
    private String caId7;
    private String caId8;

    private String itSeller;
    private String itSkin;
    private String itMobileSkin;
    private String itName;
    private String itTps;
    private String itSeoTitle;
    private String itMaker;
    private String itOrigin;
    private String itBrand;
    private String itModel;
    private LocalDate itExpiryDate;
    private String itSize;
    private String itHidden;
    private String itOptionSubject;
    private String itSupplySubject;

    private Integer itType1;
    private Integer itType2;
    private Integer itType3;
    private Integer itType4;
    private Integer itType5;
    private Integer itType6;
    private Integer itType7;

    private String itBasic;
    private String itExplan;
    private String itExplan2;
    private String itMobileExplan;

    private Integer itCustPrice;
    private Integer itPrice;
    private Float itPoint;
    private Integer itPointType;
    private Integer itSupplyPoint;
    private Integer itNotax;
    private String itSellEmail;
    private Integer itUse;
    private Integer itNocoupon;
    private Integer itSoldout;
    private Integer itStockQty;
    private Integer itStockSms;
    private Integer itOrderAva;
    private Integer itRestockExpo;
    private String itRestockDate;
    private Integer itNotiQty;
    private Integer itScType;
    private Integer itScMethod;
    private Integer itScPrice;
    private Integer itScMinimum;
    private Integer itScQty;
    private Integer itBuyMinQty;
    private Integer itBuyMaxQty;

    private String itHeadHtml;
    private String itTailHtml;
    private String itMobileHeadHtml;
    private String itMobileTailHtml;

    private Integer itHit;
    private LocalDateTime itTime;
    private LocalDateTime itUpdateTime;
    private String itIp;
    private Integer itOrder;
    private Integer itLevelStart;
    private Integer itLevelEnd;
    private String itWareLocation;
    private Integer itTelInq;
    private String itInfoGubun;
    private String itInfoValue;

    private Integer itSumQty;
    private Integer itUseCnt;
    private BigDecimal itUseAvg;
    private String itShopMemo;

    private String ecMallPid;
    private String itImg1;
    private String itImg2;
    private String itImg3;
    private String itImg4;
    private String itImg5;
    private String itImg6;
    private String itImg7;
    private String itImg8;
    private String itImg9;
    private String itImg10;
    private String itUpImg;
    private String itUpFile;
    private Integer itUpView;
    private String itFile1;
    private String itFile2;
    private String itFile3;

    private String itUrlLink1;
    private String itUrlLink2;
    private String itUrlLink3;
    private String itUrlLink4;
    private String itUrlLink5;
    private String itUrlLink6;

    private Integer itemType;
    private Integer alChk;
    private String itPartnerNick;
}