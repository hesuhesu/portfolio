package com.healingsam.angeljournal.user.domain.bang1004;

import lombok.*;
import java.io.Serializable;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class G5ShopCategory implements Serializable {

    private String caId;
    private String caName;
    private Integer caOrder;
    private String caType;
    private String caSkinDir;
    private String caMobileSkinDir;
    private String caSkin;
    private String caMobileSkin;
    private Integer caImgWidth;
    private Integer caImgHeight;
    private Integer caMobileImgWidth;
    private Integer caMobileImgHeight;
    private String caSellEmail;
    private Integer caUse;
    private Integer caStockQty;
    private Integer caExplanHtml;
    private String caHeadHtml;
    private String caTailHtml;
    private String caMobileHeadHtml;
    private String caMobileTailHtml;
    private Integer caListMod;
    private Integer caListRow;
    private Integer caMobileListMod;
    private Integer caMobileListRow;
    private String caIncludeHead;
    private String caIncludeTail;
    private String caMbId;
    private Integer caCertUse;
    private Integer caAdultUse;
    private Integer caNocoupon;

    private String ca1Subj;
    private String ca2Subj;
    private String ca3Subj;
    private String ca4Subj;
    private String ca5Subj;
    private String ca6Subj;
    private String ca7Subj;
    private String ca8Subj;
    private String ca9Subj;
    private String ca10Subj;

    private String ca1;
    private String ca2;
    private String ca3;
    private String ca4;
    private String ca5;
    private String ca6;
    private String ca7;
    private String ca8;
    private String ca9;
    private String ca10;
}