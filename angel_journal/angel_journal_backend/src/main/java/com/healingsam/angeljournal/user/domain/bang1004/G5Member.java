package com.healingsam.angeljournal.user.domain.bang1004;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
@Schema(description = "천사방 - 유저 테이블")
public class G5Member {

    private Integer mbNo;
    private String mbId;
    private String mbPassword;
    private String mbPassword2;
    private Integer mbUnlogin;
    private String mbName;
    private String mbNick;
    private LocalDate mbNickDate;
    private String mbEmail;
    private String mbHomepage;
    private Integer mbLevel;
    private String mbSex;
    private String mbBirth;
    private String mbTel;
    private String mbHp;
    private String mbCertify;
    private Integer mbAdult;
    private String mbDupinfo;
    private String mbZip1;
    private String mbZip2;
    private String mbAddr1;
    private String mbAddr2;
    private String mbAddr3;
    private String mbAddrJibeon;
    private String mbSignature;
    private String mbRecommend;
    private Integer mbPoint;
    private Integer mbTotPoint;       // shop + comm 합산 포인트
    private Integer mbShopPoint;      // shop 포인트
    private Integer mbCommPoint;      // comm 포인트
    private LocalDateTime mbTodayLogin;
    private String mbLoginIp;
    private LocalDateTime mbDatetime;
    private String mbIp;
    private String mbLeaveDate;
    private String mbInterceptDate;
    private LocalDateTime mbEmailCertify;
    private String mbEmailCertify2;
    private String mbMemo;
    private String mbLostCertify;
    private Integer mbMailling;
    private Integer mbSms;
    private Integer mbOpen;
    private LocalDate mbOpenDate;
    private String mbProfile;
    private String mbMemoCall;
    private Integer mbMemoCnt;
    private Integer mbScrapCnt;
    private Integer mbSingoCnt;
    private String mbNotPoint;
    private String mb1;
    private String mb2;
    private String mb3;
    private String mb4;
    private String mb5;
    private String mb6;
    private String mb7;
    private Integer mb8;
    private String mb9;
    private String mb10;
    private String mbSido;
    private String mbSigungu;
    private String mbLat;
    private String mbLng;
    private String mbSubAdmin;
    private String mbShopAdmin;
    private String mbShoppingMemo;
    private String mbShoppingMemoId;       // 쇼핑관리메모 수정한 ID
    private LocalDateTime mbShoppingMemoDate; // 쇼핑관리메모 수정된 날짜
    private Integer mbBojoCount;           // 보조자료 마지막 받은 차수 카운트
    private LocalDateTime mbBojoUpdateDate; // 보조자료 카운트 리셋 수정 날짜
    private String mbBojoResetMbId;        // 보조자료 리셋 계정
    private String mbCartNames;
    private String mbWishNames;
    private String mbPointMemo;
    private String mbTest;
    private String mbNumber;
}
