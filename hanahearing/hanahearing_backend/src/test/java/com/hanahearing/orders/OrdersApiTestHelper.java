package com.hanahearing.orders;

import com.hanahearing.orders.dto.req.CreateOrdersReq;
import com.hanahearing.orders.dto.req.CreateOrdersReq.OrdersItemReq;
import com.hanahearing.orders.dto.req.CreateOrdersReq.OrdersItemDocumentReq;

import java.math.BigDecimal;
import java.util.List;

/**
 * 주문 API 테스트용 헬퍼 클래스
 *
 * testuserSTORE 계정과 관련된 테스트 데이터 및 유틸리티 제공
 */
public class OrdersApiTestHelper {

    // testuserSTORE 계정 정보
    public static final class TestUser {
        public static final String LOGIN_ID = "testuserSTORE";
        public static final Integer USER_ID = 15;
        public static final String NAME = "테스트2";
        public static final String EMAIL = "test3@example.com";
        public static final String MOBILE_PHONE = "010-1234-5678";
        public static final String ROLE = "2"; // 가맹점주
        public static final String STATUS = "A"; // 승인완료
    }

    // 테스트용 토큰들
    public static final class TestTokens {
        // 잘못된 토큰 (서명이 유효하지 않음)
        public static final String INVALID_TOKEN = "eyJhbGciOiJSUzI1NiJ9.INVALID_PAYLOAD.INVALID_SIGNATURE";

        // 다른 사용자 토큰 (권한 테스트용)
        public static final String OTHER_USER_TOKEN = "eyJhbGciOiJSUzI1NiJ9.eyJhdWQiOiJodHRwczovL2lkZW50aXR5dG9vbGtpdC5nb29nbGVhcGlzLmNvbS9nb29nbGUuaWRlbnRpdHkuaWRlbnRpdHl0b29sa2l0LnYxLklkZW50aXR5VG9vbGtpdCIsImNsYWltcyI6eyJsb2dpbklkIjoidGVzdHVzZXJPVEhFUiIsInJvbGUiOiIzIiwibW9iaWxlUGhvbmUiOiIwMTAtOTk5OS05OTk5IiwibmFtZSI6Iu2FjOyKpOqzoOqwnSIsInVzZXJJZCI6OTksImVtYWlsIjoidGVzdG90aGVyQGV4YW1wbGUuY29tIiwic3RhdHVzIjoiQSJ9LCJleHAiOjE3NTIwNTMzMDAsImlhdCI6MTc1MjA1MTUwMCwiaXNzIjo5OSwic3ViIjo5OSwidWlkIjo5OX0.OTHER_USER_SIGNATURE";
    }

    // 테스트용 가맹점 ID들
    public static final class TestFranchises {
        // testuserSTORE가 접근 가능한 가맹점 ID (franchiseIds: "4,8,1,9999")
        public static final Integer VALID_FRANCHISE_ID = 4;
        public static final Integer ANOTHER_VALID_FRANCHISE_ID = 8;

        // testuserSTORE가 접근 불가능한 가맹점 ID
        public static final Integer UNAUTHORIZED_FRANCHISE_ID = 999;

        // 존재하지 않는 가맹점 ID
        public static final Integer NON_EXISTENT_FRANCHISE_ID = 99999;
    }

    // 테스트용 고객 ID들
    public static final class TestCustomers {
        // testuserSTORE가 접근 가능한 고객 ID
        public static final Long VALID_CUSTOMER_ID = 6L;

        // testuserSTORE가 접근 불가능한 고객 ID
        public static final Long UNAUTHORIZED_CUSTOMER_ID = 999L;

        // 존재하지 않는 고객 ID
        public static final Long NON_EXISTENT_CUSTOMER_ID = 99999L;
    }

    // 테스트용 제품 ID들
    public static final class TestProducts {
        // 일반 제품 ID (완제품)
        public static final int GENERAL_PRODUCT_ID = 1;
        public static final int ANOTHER_PRODUCT_ID = 2;

        // 귓속형 보청기 제품 ID
        public static final int IN_THE_EAR_PRODUCT_ID = 10;

        // 이어몰드 제품 ID
        public static final int EAR_MOLD_PRODUCT_ID = 20;

        // 오픈이어 제품 ID
        public static final int OPEN_EAR_PRODUCT_ID = 30;

        // 오픈형 제품 ID들 (다양한 오픈형 제품 테스트용)
        public static final int OPEN_TYPE_PRODUCT_ID_1 = 31;
        public static final int OPEN_TYPE_PRODUCT_ID_2 = 87;
        public static final int OPEN_TYPE_RIC_PRODUCT_ID = 99;

        // 존재하지 않는 제품 ID
        public static final int NON_EXISTENT_PRODUCT_ID = 99999;
    }

    // 주문 요청 데이터 생성기
    public static final class OrdersRequestFixtures {

        /**
         * 기본적인 유효한 주문 요청 (일반 제품)
         */
        public static CreateOrdersReq createBasicOrderRequest() {
            OrdersItemReq orderItem = OrdersItemReq.builder()
                    .productId(TestProducts.GENERAL_PRODUCT_ID)
                    .productIndex(1)
                    .productName("기본 보청기")
                    .hearingAidTypeKor("기본형")
                    .quantity(1)
                    .purchaseUnitPrice(800000L)
                    .purchaseTotalPrice(800000L)
                    .earSide("R") // 우측
                    .manufacturerId(1)
                    .categoryId(1)
                    .productCategoryName("보청기")
                    .ordersState("1")
                    .build();

            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of(orderItem))
                    .build();
        }

        /**
         * 여러 제품이 포함된 주문 요청
         */
        public static CreateOrdersReq createMultipleItemsOrderRequest() {
            OrdersItemReq item1 = OrdersItemReq.builder()
                    .productId(TestProducts.GENERAL_PRODUCT_ID)
                    .productIndex(1)
                    .productName("기본 보청기")
                    .hearingAidTypeKor("기본형")
                    .quantity(1)
                    .purchaseUnitPrice(800000L)
                    .purchaseTotalPrice(800000L)
                    .earSide("R")
                    .manufacturerId(1)
                    .categoryId(1)
                    .productCategoryName("보청기")
                    .ordersState("1")
                    .build();

            OrdersItemReq item2 = OrdersItemReq.builder()
                    .productId(TestProducts.ANOTHER_PRODUCT_ID)
                    .productIndex(2)
                    .productName("고급 보청기")
                    .hearingAidTypeKor("고급형")
                    .quantity(2)
                    .purchaseUnitPrice(1200000L)
                    .purchaseTotalPrice(2400000L)
                    .earSide("L")
                    .manufacturerId(1)
                    .categoryId(1)
                    .productCategoryName("보청기")
                    .ordersState("1")
                    .build();

            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of(item1, item2))
                    .build();
        }

        /**
         * 귓속형 보청기 주문 요청 (문서 필수)
         */
        public static CreateOrdersReq createInTheEarOrderRequest() {
            OrdersItemDocumentReq documentReq = OrdersItemDocumentReq.builder()
                    .orderType("귓속형")
                    .orderDate("2025-01-28")
                    .deliveryRequestDate("2025-02-05")
                    .orderCompanyName("하나보청기 테스트점")
                    .orderCompanyContact("02-1234-5678")
                    .customerName("테스트 고객")
                    .customerBirthdate("1970-01-01")
                    .hasHearingAidExperience("유")
                    .htr125("20")
                    .htl125("25")
                    .htr250("30")
                    .htl250("35")
                    .htr500("40")
                    .htl500("45")
                    .htr1000("50")
                    .htl1000("55")
                    .htr1500("60")
                    .htl1500("65")
                    .htr2000("70")
                    .htl2000("75")
                    .htr3000("80")
                    .htl3000("85")
                    .htr4000("90")
                    .htl4000("95")
                    .htr6000("100")
                    .htl6000("105")
                    .htr8000("110")
                    .htl8000("115")
                    .productNameRight("귓속형 RH")
                    .productNameLeft("귓속형 LH")
                    .shellType("Full Shell")
                    .batteryRight("312")
                    .batteryLeft("312")
                    .batteryOutput("High")
                    .ventRight("Standard")
                    .ventLeft("Standard")
                    .isVentManufacturerRecommended("Y")
                    .ventLength("5mm")
                    .shellColor("Beige")
                    .faceplateColor("Black")
                    .handleType("String")
                    .optionChoice("Telecoil")
                    .waxGuard("HF4")
                    .accessories("Cleaning Kit")
                    .deliveryMethod("택배")
                    .additionalRequests("귓속형 제작 특이사항")
                    .build();

            OrdersItemReq orderItem = OrdersItemReq.builder()
                    .productId(TestProducts.IN_THE_EAR_PRODUCT_ID)
                    .productIndex(1)
                    .productName("귓속형 보청기")
                    .hearingAidTypeKor("귓속형")
                    .quantity(1)
                    .purchaseUnitPrice(1600000L)
                    .purchaseTotalPrice(1600000L)
                    .earSide("R")
                    .manufacturerId(1)
                    .categoryId(1)
                    .productCategoryName("보청기")
                    .ordersState("1")
                    .ordersItemDocumentReq(documentReq)
                    .build();

            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of(orderItem))
                    .build();
        }

        /**
         * 이어몰드 주문 요청 (문서 필수)
         */
        public static CreateOrdersReq createEarMoldOrderRequest() {
            OrdersItemDocumentReq documentReq = OrdersItemDocumentReq.builder()
                    .orderType("이어몰드")
                    .orderDate("2025-01-28")
                    .deliveryRequestDate("2025-02-05")
                    .orderCompanyName("하나보청기 테스트점")
                    .orderCompanyContact("02-1234-5678")
                    .customerName("테스트 고객")
                    .customerBirthdate("1970-01-01")
                    .hasHearingAidExperience("유")
                    .htr125("20")
                    .htl125("25")
                    .htr250("30")
                    .htl250("35")
                    .htr500("40")
                    .htl500("45")
                    .htr1000("50")
                    .htl1000("55")
                    .htr1500("60")
                    .htl1500("65")
                    .htr2000("70")
                    .htl2000("75")
                    .htr3000("80")
                    .htl3000("85")
                    .htr4000("90")
                    .htl4000("95")
                    .htr6000("100")
                    .htl6000("105")
                    .htr8000("110")
                    .htl8000("115")
                    .ricShellType1("Half Shell")
                    .ricShellType2("Canal")
                    .ricKernelLength("Long")
                    .ricCoatingType("Soft")
                    .ricShellColor("Clear")
                    .ricReceiver("LP")
                    .ricWaxGuard("Yes")
                    .bteShellType1("Standard")
                    .bteShellType2("Slim Tube")
                    .bteKernelLength("Short")
                    .bteTubeType("Standard")
                    .ventType("Open")
                    .ventSize("2mm")
                    .ventL("Round")
                    .ventR("Slit")
                    .handleLength("Long")
                    .directHandleLength("7mm")
                    .deliveryMethod("택배")
                    .additionalRequests("이어몰드 제작 주의사항")
                    .build();

            OrdersItemReq orderItem = OrdersItemReq.builder()
                    .productId(TestProducts.EAR_MOLD_PRODUCT_ID)
                    .productIndex(1)
                    .productName("이어몰드")
                    .hearingAidTypeKor("이어몰드")
                    .quantity(1)
                    .purchaseUnitPrice(150000L)
                    .purchaseTotalPrice(150000L)
                    .earSide("B") // 양측
                    .manufacturerId(1)
                    .categoryId(1)
                    .productCategoryName("보청기")
                    .ordersState("1")
                    .ordersItemDocumentReq(documentReq)
                    .build();

            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of(orderItem))
                    .build();
        }

        /**
         * 오픈이어 주문 요청 (문서 필수)
         */
        public static CreateOrdersReq createOpenEarOrderRequest() {
            OrdersItemDocumentReq documentReq = OrdersItemDocumentReq.builder()
                    .orderType("오픈형")
                    .orderDate("2025-01-28")
                    .deliveryRequestDate("2025-02-05")
                    .orderCompanyName("하나보청기 테스트점")
                    .orderCompanyContact("02-1234-5678")
                    .customerName("테스트 고객")
                    .customerBirthdate("1970-01-01")
                    .hasHearingAidExperience("유")
                    .htr125("20")
                    .htl125("25")
                    .htr250("30")
                    .htl250("35")
                    .htr500("40")
                    .htl500("45")
                    .htr1000("50")
                    .htl1000("55")
                    .htr1500("60")
                    .htl1500("65")
                    .htr2000("70")
                    .htl2000("75")
                    .htr3000("80")
                    .htl3000("85")
                    .htr4000("90")
                    .htl4000("95")
                    .htr6000("100")
                    .htl6000("105")
                    .htr8000("110")
                    .htl8000("115")
                    .openColor("red")
                    .openReceiverOutput("1")
                    .openReceiverLength("1")
                    .openReceiverDirection("Right")
                    .openShellType("Standard")
                    .openShellSize("10")
                    .openBatteryType("Rechargeable")
                    .openBteType("Yes")
                    .deliveryMethod("택배")
                    .additionalRequests("오픈이어 제작 정보")
                    .build();

            OrdersItemReq orderItem = OrdersItemReq.builder()
                    .productId(TestProducts.OPEN_EAR_PRODUCT_ID)
                    .productIndex(1)
                    .productName("오픈이어")
                    .hearingAidTypeKor("오픈이어")
                    .quantity(1)
                    .purchaseUnitPrice(400000L)
                    .purchaseTotalPrice(400000L)
                    .earSide("L")
                    .manufacturerId(1)
                    .categoryId(1)
                    .productCategoryName("보청기")
                    .ordersState("1")
                    .ordersItemDocumentReq(documentReq)
                    .build();

            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of(orderItem))
                    .build();
        }

        /**
         * 문서가 누락된 귓속형 주문 요청 (에러 발생용)
         */
        public static CreateOrdersReq createInTheEarOrderWithoutDocument() {
            OrdersItemReq orderItem = OrdersItemReq.builder()
                    .productId(TestProducts.IN_THE_EAR_PRODUCT_ID)
                    .productIndex(1)
                    .productName("귓속형 보청기")
                    .hearingAidTypeKor("귓속형")
                    .quantity(1)
                    .purchaseUnitPrice(1600000L)
                    .purchaseTotalPrice(1600000L)
                    .earSide("R")
                    .manufacturerId(1)
                    .categoryId(1)
                    .productCategoryName("보청기")
                    .ordersState("1")
                    // ordersItemDocumentReq 누락 - 에러 발생해야 함
                    .build();

            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of(orderItem))
                    .build();
        }

        /**
         * 유효하지 않은 제품 ID를 포함한 주문 요청
         */
        public static CreateOrdersReq createInvalidProductOrderRequest() {
            OrdersItemReq orderItem = OrdersItemReq.builder()
                    .productId(TestProducts.NON_EXISTENT_PRODUCT_ID)
                    .productIndex(1)
                    .productName("존재하지 않는 제품")
                    .hearingAidTypeKor("기본형")
                    .quantity(1)
                    .purchaseUnitPrice(800000L)
                    .purchaseTotalPrice(800000L)
                    .earSide("R")
                    .manufacturerId(1)
                    .categoryId(1)
                    .productCategoryName("보청기")
                    .ordersState("1")
                    .build();

            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of(orderItem))
                    .build();
        }

        /**
         * 빈 주문 항목 리스트 (에러 발생용)
         */
        public static CreateOrdersReq createEmptyOrderRequest() {
            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of()) // 빈 리스트
                    .build();
        }

        /**
         * 권한 없는 고객의 주문 요청
         */
        public static CreateOrdersReq createUnauthorizedCustomerOrderRequest() {
            OrdersItemReq orderItem = OrdersItemReq.builder()
                    .productId(TestProducts.GENERAL_PRODUCT_ID)
                    .productIndex(1)
                    .productName("기본 보청기")
                    .hearingAidTypeKor("기본형")
                    .quantity(1)
                    .purchaseUnitPrice(800000L)
                    .purchaseTotalPrice(800000L)
                    .earSide("R")
                    .manufacturerId(1)
                    .categoryId(1)
                    .productCategoryName("보청기")
                    .ordersState("1")
                    .build();

            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of(orderItem))
                    .build();
        }

        /**
         * 소비자 직접 주문 요청
         */
        public static CreateOrdersReq createConsumerOrderRequest() {
            OrdersItemReq orderItem = OrdersItemReq.builder()
                    .productId(TestProducts.GENERAL_PRODUCT_ID)
                    .productIndex(1)
                    .productName("소비자용 보청기")
                    .hearingAidTypeKor("기본형")
                    .quantity(1)
                    .purchaseUnitPrice(800000L)
                    .purchaseTotalPrice(800000L)
                    .earSide("R")
                    .manufacturerId(1)
                    .categoryId(1)
                    .productCategoryName("보청기")
                    .ordersState("1")
                    .build();

            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of(orderItem))
                    .build();
        }

        /**
         * 오픈형 보청기 주문 요청 (RIC 타입) - 문서 포함
         */
        public static CreateOrdersReq createOpenTypeRicOrderRequest() {
            OrdersItemDocumentReq documentReq = OrdersItemDocumentReq.builder()
                    .orderType("오픈형")
                    .orderDate("2025-01-28")
                    .deliveryRequestDate("2025-02-05")
                    .orderCompanyName("하나보청기 테스트점")
                    .orderCompanyContact("02-1234-5678")
                    .customerName("테스트 고객")
                    .customerBirthdate("1980-05-15")
                    .hasHearingAidExperience("유")
                    .htr125("15")
                    .htl125("20")
                    .htr250("25")
                    .htl250("30")
                    .htr500("35")
                    .htl500("40")
                    .htr1000("45")
                    .htl1000("50")
                    .htr1500("55")
                    .htl1500("60")
                    .htr2000("65")
                    .htl2000("70")
                    .htr3000("75")
                    .htl3000("80")
                    .htr4000("85")
                    .htl4000("90")
                    .htr6000("95")
                    .htl6000("100")
                    .htr8000("105")
                    .htl8000("110")
                    .openColor("베이지")
                    .openReceiverOutput("M")
                    .openReceiverLength("2")
                    .openReceiverDirection("Right")
                    .openShellType("오픈돔")
                    .openShellSize("M")
                    .openBatteryType("충전형")
                    .openBteType("RIC")
                    .deliveryMethod("택배")
                    .additionalRequests("RIC 타입 오픈형 보청기 제작 요청")
                    .build();

            OrdersItemReq orderItem = OrdersItemReq.builder()
                    .productId(TestProducts.OPEN_TYPE_RIC_PRODUCT_ID)
                    .productIndex(1)
                    .productName("오픈형 RIC 보청기")
                    .hearingAidTypeKor("오픈형")
                    .quantity(1)
                    .purchaseUnitPrice(1200000L)
                    .purchaseTotalPrice(1200000L)
                    .earSide("R")
                    .manufacturerId(2)
                    .categoryId(2)
                    .productCategoryName("오픈형보청기")
                    .ordersState("1")
                    .ordersItemDocumentReq(documentReq)
                    .build();

            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of(orderItem))
                    .build();
        }

        /**
         * 오픈형 보청기 주문 요청 (BTE 타입) - 문서 포함
         */
        public static CreateOrdersReq createOpenTypeBteOrderRequest() {
            OrdersItemDocumentReq documentReq = OrdersItemDocumentReq.builder()
                    .orderType("오픈형")
                    .orderDate("2025-01-28")
                    .deliveryRequestDate("2025-02-10")
                    .orderCompanyName("하나보청기 테스트점")
                    .orderCompanyContact("02-1234-5678")
                    .customerName("테스트 고객2")
                    .customerBirthdate("1975-03-20")
                    .hasHearingAidExperience("무")
                    .htr125("20")
                    .htl125("25")
                    .htr250("30")
                    .htl250("35")
                    .htr500("40")
                    .htl500("45")
                    .htr1000("50")
                    .htl1000("55")
                    .htr1500("60")
                    .htl1500("65")
                    .htr2000("70")
                    .htl2000("75")
                    .htr3000("80")
                    .htl3000("85")
                    .htr4000("90")
                    .htl4000("95")
                    .htr6000("100")
                    .htl6000("105")
                    .htr8000("110")
                    .htl8000("115")
                    .openColor("브라운")
                    .openReceiverOutput("HP")
                    .openReceiverLength("3")
                    .openReceiverDirection("Left")
                    .openShellType("클로즈돔")
                    .openShellSize("L")
                    .openBatteryType("배터리형")
                    .openBteType("BTE")
                    .deliveryMethod("직접수령")
                    .additionalRequests("BTE 타입 오픈형 보청기, 고출력 필요")
                    .build();

            OrdersItemReq orderItem = OrdersItemReq.builder()
                    .productId(TestProducts.OPEN_TYPE_PRODUCT_ID_1)
                    .productIndex(1)
                    .productName("오픈형 BTE 보청기")
                    .hearingAidTypeKor("오픈형")
                    .quantity(1)
                    .purchaseUnitPrice(1500000L)
                    .purchaseTotalPrice(1500000L)
                    .earSide("L")
                    .manufacturerId(3)
                    .categoryId(2)
                    .productCategoryName("오픈형보청기")
                    .ordersState("1")
                    .ordersItemDocumentReq(documentReq)
                    .build();

            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of(orderItem))
                    .build();
        }

        /**
         * 오픈형 양측 보청기 주문 요청 (다중 제품)
         */
        public static CreateOrdersReq createOpenTypeBilateralOrderRequest() {
            OrdersItemDocumentReq documentReq = OrdersItemDocumentReq.builder()
                    .orderType("오픈형")
                    .orderDate("2025-01-28")
                    .deliveryRequestDate("2025-02-15")
                    .orderCompanyName("하나보청기 테스트점")
                    .orderCompanyContact("02-1234-5678")
                    .customerName("테스트 고객3")
                    .customerBirthdate("1985-07-10")
                    .hasHearingAidExperience("유")
                    .htr125("25")
                    .htl125("30")
                    .htr250("35")
                    .htl250("40")
                    .htr500("45")
                    .htl500("50")
                    .htr1000("55")
                    .htl1000("60")
                    .htr1500("65")
                    .htl1500("70")
                    .htr2000("75")
                    .htl2000("80")
                    .htr3000("85")
                    .htl3000("90")
                    .htr4000("95")
                    .htl4000("100")
                    .htr6000("105")
                    .htl6000("110")
                    .htr8000("115")
                    .htl8000("120")
                    .openColor("그레이")
                    .openReceiverOutput("LP")
                    .openReceiverLength("2")
                    .openReceiverDirection("Both")
                    .openShellType("파워돔")
                    .openShellSize("M")
                    .openBatteryType("충전형")
                    .openBteType("RIC")
                    .deliveryMethod("택배")
                    .additionalRequests("양측 착용, 동일 사양으로 제작")
                    .build();

            OrdersItemReq rightItem = OrdersItemReq.builder()
                    .productId(TestProducts.OPEN_TYPE_PRODUCT_ID_2)
                    .productIndex(1)
                    .productName("오픈형 보청기 (우측)")
                    .hearingAidTypeKor("오픈형")
                    .quantity(1)
                    .purchaseUnitPrice(1000000L)
                    .purchaseTotalPrice(1000000L)
                    .earSide("R")
                    .manufacturerId(4)
                    .categoryId(2)
                    .productCategoryName("오픈형보청기")
                    .ordersState("1")
                    .ordersItemDocumentReq(documentReq)
                    .build();

            OrdersItemReq leftItem = OrdersItemReq.builder()
                    .productId(TestProducts.OPEN_TYPE_PRODUCT_ID_2)
                    .productIndex(2)
                    .productName("오픈형 보청기 (좌측)")
                    .hearingAidTypeKor("오픈형")
                    .quantity(1)
                    .purchaseUnitPrice(1000000L)
                    .purchaseTotalPrice(1000000L)
                    .earSide("L")
                    .manufacturerId(4)
                    .categoryId(2)
                    .productCategoryName("오픈형보청기")
                    .ordersState("1")
                    .ordersItemDocumentReq(documentReq)
                    .build();

            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of(rightItem, leftItem))
                    .build();
        }

        /**
         * 오픈형 보청기 주문 요청 - 문서 누락 (에러 발생용)
         */
        public static CreateOrdersReq createOpenTypeOrderWithoutDocument() {
            OrdersItemReq orderItem = OrdersItemReq.builder()
                    .productId(TestProducts.OPEN_TYPE_PRODUCT_ID_1)
                    .productIndex(1)
                    .productName("오픈형 보청기")
                    .hearingAidTypeKor("오픈형")
                    .quantity(1)
                    .purchaseUnitPrice(1000000L)
                    .purchaseTotalPrice(1000000L)
                    .earSide("R")
                    .manufacturerId(2)
                    .categoryId(2)
                    .productCategoryName("오픈형보청기")
                    .ordersState("1")
                    // ordersItemDocumentReq 누락 - 에러 발생해야 함
                    .build();

            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of(orderItem))
                    .build();
        }

        /**
         * 오픈형이 아닌 제품을 오픈형으로 잘못 분류한 주문 요청
         */
        public static CreateOrdersReq createNonOpenTypeWithOpenCategoryRequest() {
            OrdersItemReq orderItem = OrdersItemReq.builder()
                    .productId(TestProducts.GENERAL_PRODUCT_ID)
                    .productIndex(1)
                    .productName("일반 보청기")
                    .hearingAidTypeKor("오픈형") // 오픈형으로 설정했지만
                    .quantity(1)
                    .purchaseUnitPrice(800000L)
                    .purchaseTotalPrice(800000L)
                    .earSide("R")
                    .manufacturerId(1)
                    .categoryId(1)
                    .productCategoryName("보청기") // 카테고리는 일반 보청기 (오픈형 포함 안됨)
                    .ordersState("1")
                    .build();

            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of(orderItem))
                    .build();
        }

        /**
         * 복합 주문 생성 - 오픈형, 이어몰드형, 귓속형, B타입 모두 포함
         * 4가지 타입을 모두 묶어서 동시에 보내는 테스트용
         */
        public static CreateOrdersReq createComprehensiveMultiTypeOrderRequest() {
            // 1. 오픈형 보청기 (RIC)
            OrdersItemReq openTypeItem = OrdersItemReq.builder()
                    .productId(TestProducts.OPEN_TYPE_PRODUCT_ID_1)
                    .productIndex(1)
                    .productName("오픈형 RIC 보청기")
                    .hearingAidTypeKor("오픈형")
                    .quantity(1)
                    .purchaseUnitPrice(1500000L)
                    .purchaseTotalPrice(1500000L)
                    .earSide("R")
                    .manufacturerId(1)
                    .categoryId(1)
                    .productCategoryName("오픈형보청기")
                    .ordersState("1")
                    .ordersItemDocumentReq(createOpenTypeDocument())
                    .build();

            // 2. 이어몰드형 보청기
            OrdersItemReq earMoldItem = OrdersItemReq.builder()
                    .productId(TestProducts.EAR_MOLD_PRODUCT_ID)
                    .productIndex(2)
                    .productName("이어몰드 보청기")
                    .hearingAidTypeKor("이어몰드")
                    .quantity(1)
                    .purchaseUnitPrice(1800000L)
                    .purchaseTotalPrice(1800000L)
                    .earSide("L")
                    .manufacturerId(2)
                    .categoryId(2)
                    .productCategoryName("이어몰드")
                    .ordersState("1")
                    .ordersItemDocumentReq(createEarMoldDocument())
                    .build();

            // 3. 귓속형 보청기
            OrdersItemReq inTheEarItem = OrdersItemReq.builder()
                    .productId(TestProducts.IN_THE_EAR_PRODUCT_ID)
                    .productIndex(3)
                    .productName("귓속형 보청기")
                    .hearingAidTypeKor("귓속형")
                    .quantity(1)
                    .purchaseUnitPrice(2000000L)
                    .purchaseTotalPrice(2000000L)
                    .earSide("R")
                    .manufacturerId(3)
                    .categoryId(3)
                    .productCategoryName("귓속형")
                    .ordersState("1")
                    .ordersItemDocumentReq(createInTheEarDocument())
                    .build();

            // 4. B타입 보청기
            OrdersItemReq bTypeItem = OrdersItemReq.builder()
                    .productId(TestProducts.GENERAL_PRODUCT_ID)
                    .productIndex(4)
                    .productName("B타입 보청기")
                    .hearingAidTypeKor("B")
                    .quantity(1)
                    .purchaseUnitPrice(1200000L)
                    .purchaseTotalPrice(1200000L)
                    .earSide("L")
                    .manufacturerId(4)
                    .categoryId(4)
                    .productCategoryName("B타입")
                    .ordersState("1")
                    .ordersItemDocumentReq(createBTypeDocument())
                    .build();

            return CreateOrdersReq.builder()
                    .ordersItemReqList(List.of(openTypeItem, earMoldItem, inTheEarItem, bTypeItem))
                    .build();
        }

        /**
         * 오픈형 문서 데이터 생성
         */
        private static OrdersItemDocumentReq createOpenTypeDocument() {
            return OrdersItemDocumentReq.builder()
                    .orderType("오픈형")
                    .orderDate("2025-01-15")
                    .isAssistanceApplied("N")
                    .deliveryRequestDate("2025-01-25")
                    .orderCompanyName("하나보청기 테스트점")
                    .orderCompanyContact("02-1234-5678")
                    .customerName("김테스트")
                    .customerBirthdate("1980-01-01")
                    .hasHearingAidExperience("유")
                    // 청력 데이터
                    .htr125("20").htl125("25")
                    .htr250("30").htl250("35")
                    .htr500("40").htl500("45")
                    .htr1000("50").htl1000("55")
                    .htr1500("60").htl1500("65")
                    .htr2000("70").htl2000("75")
                    .htr3000("80").htl3000("85")
                    .htr4000("90").htl4000("95")
                    .htr6000("100").htl6000("105")
                    .htr8000("110").htl8000("115")
                    // 오픈형 전용 필드
                    .openColor("베이지")
                    .openReceiverOutput("MP")
                    .openReceiverLength("Medium")
                    .openReceiverDirection("Right")
                    .openShellType("Open Dome")
                    .openShellSize("10mm")
                    .openBatteryType("충전식")
                    .openBteType("Standard")
                    .deliveryMethod("택배")
                    .additionalRequests("오픈형 테스트 주문")
                    .build();
        }

        /**
         * 이어몰드형 문서 데이터 생성
         */
        private static OrdersItemDocumentReq createEarMoldDocument() {
            return OrdersItemDocumentReq.builder()
                    .orderType("이어몰드")
                    .orderDate("2025-01-15")
                    .isAssistanceApplied("Y")
                    .deliveryRequestDate("2025-01-25")
                    .orderCompanyName("하나보청기 테스트점")
                    .orderCompanyContact("02-1234-5678")
                    .customerName("이테스트")
                    .customerBirthdate("1975-05-15")
                    .hasHearingAidExperience("무")
                    // 청력 데이터
                    .htr125("15").htl125("20")
                    .htr250("25").htl250("30")
                    .htr500("35").htl500("40")
                    .htr1000("45").htl1000("50")
                    .htr1500("55").htl1500("60")
                    .htr2000("65").htl2000("70")
                    .htr3000("75").htl3000("80")
                    .htr4000("85").htl4000("90")
                    .htr6000("95").htl6000("100")
                    .htr8000("105").htl8000("110")
                    // 이어몰드형 전용 필드 (RIC)
                    .ricShellType1("Half Shell")
                    .ricShellType2("Canal")
                    .ricKernelLength("Long")
                    .ricCoatingType("Soft")
                    .ricShellColor("Clear")
                    .ricReceiver("LP")
                    .ricWaxGuard("Yes")
                    // 이어몰드형 전용 필드 (BTE)
                    .bteShellType1("Standard")
                    .bteShellType2("Slim Tube")
                    .bteKernelLength("Short")
                    .bteTubeType("Standard")
                    .ventType("Open")
                    .ventSize("2mm")
                    .ventL("Round")
                    .ventR("Slit")
                    .handleLength("Long")
                    .directHandleLength("7mm")
                    .deliveryMethod("직접수령")
                    .additionalRequests("이어몰드 테스트 주문")
                    .build();
        }

        /**
         * 귓속형 문서 데이터 생성
         */
        private static OrdersItemDocumentReq createInTheEarDocument() {
            return OrdersItemDocumentReq.builder()
                    .orderType("B")
                    .orderDate("2025-01-15")
                    .isAssistanceApplied("Y")
                    .deliveryRequestDate("2025-01-25")
                    .orderCompanyName("하나보청기 테스트점")
                    .orderCompanyContact("02-1234-5678")
                    .customerName("박테스트")
                    .customerBirthdate("1970-12-31")
                    .hasHearingAidExperience("유")
                    // 청력 데이터
                    .htr125("25").htl125("30")
                    .htr250("35").htl250("40")
                    .htr500("45").htl500("50")
                    .htr1000("55").htl1000("60")
                    .htr1500("65").htl1500("70")
                    .htr2000("75").htl2000("80")
                    .htr3000("85").htl3000("90")
                    .htr4000("95").htl4000("100")
                    .htr6000("105").htl6000("110")
                    .htr8000("115").htl8000("120")
                    // 귓속형 전용 필드
                    .productNameRight("귓속형 RH")
                    .productNameLeft("귓속형 LH")
                    .shellType("Full Shell")
                    .batteryRight("312")
                    .batteryLeft("312")
                    .batteryOutput("High")
                    .ventRight("Standard")
                    .ventLeft("Standard")
                    .isVentManufacturerRecommended("Y")
                    .ventLength("5mm")
                    .shellColor("Beige")
                    .faceplateColor("Black")
                    .handleType("String")
                    .optionChoice("Telecoil")
                    .waxGuard("HF4")
                    .accessories("Cleaning Kit")
                    .deliveryMethod("택배")
                    .additionalRequests("귓속형 테스트 주문")
                    .build();
        }

        /**
         * B타입 문서 데이터 생성
         */
        private static OrdersItemDocumentReq createBTypeDocument() {
            return OrdersItemDocumentReq.builder()
                    .orderType("B")
                    .orderDate("2025-01-15")
                    .isAssistanceApplied("N")
                    .deliveryRequestDate("2025-01-25")
                    .orderCompanyName("하나보청기 테스트점")
                    .orderCompanyContact("02-1234-5678")
                    .customerName("최테스트")
                    .customerBirthdate("1985-08-20")
                    .hasHearingAidExperience("유")
                    // 청력 데이터
                    .htr125("10").htl125("15")
                    .htr250("20").htl250("25")
                    .htr500("30").htl500("35")
                    .htr1000("40").htl1000("45")
                    .htr1500("50").htl1500("55")
                    .htr2000("60").htl2000("65")
                    .htr3000("70").htl3000("75")
                    .htr4000("80").htl4000("85")
                    .htr6000("90").htl6000("95")
                    .htr8000("100").htl8000("105")
                    // B타입 전용 필드
                    .productNameRight("B타입 RH")
                    .productNameLeft("B타입 LH")
                    .shellType("Canal")
                    .batteryRight("10A")
                    .batteryLeft("10A")
                    .batteryOutput("Medium")
                    .ventRight("Select")
                    .ventLeft("Select")
                    .isVentManufacturerRecommended("N")
                    .ventLength("3mm")
                    .shellColor("Brown")
                    .faceplateColor("Red")
                    .handleType("Pull Tab")
                    .optionChoice("Volume Control")
                    .waxGuard("ProWax")
                    .accessories("Battery Pack")
                    .deliveryMethod("직접수령")
                    .additionalRequests("B타입 테스트 주문")
                    .build();
        }
    }

    // API 경로 상수
    public static final class ApiPaths {
        public static final String CREATE_ORDERS = "/api/orders/{franchiseId}";
        public static final String GET_ORDERS = "/api/orders/{franchiseId}/{ordersId}";
        public static final String FIND_ORDERS = "/api/orders/{franchiseId}/list";
        public static final String CREATE_ORDERS_PAYMENT = "/api/orders/{franchiseId}/{ordersId}/payment";
        public static final String GET_ORDERS_PAYMENT = "/api/orders/{franchiseId}/{ordersId}/payment";
        public static final String UPLOAD_ORDERS_DOCUMENT = "/api/orders/{franchiseId}/document-files";
        public static final String PG_INIT = "/api/orders/pg/payments/init";
        public static final String PG_APPROVAL = "/api/orders/pg/payments/approval";
        public static final String PG_CANCEL_WHOLE = "/api/orders/pg/payments/cancel/whole";
        public static final String PG_CANCEL_PART = "/api/orders/pg/payments/cancel/part";
        public static final String FIND_PRODUCT_FOR_ORDERS = "/api/orders/product/list/{franchiseId}";
        public static final String FIND_AID_CATEGORY = "/api/orders/product/aid-category";
        public static final String FIND_AID_MANUFACTURER = "/api/orders/product/aid-manufacturer";
        public static final String FIND_AID_PLATFORM = "/api/orders/product/aid-platform/{productCategoryId}/{manufacturerId}";
        public static final String FIND_AID_TYPE = "/api/orders/product/aid-type/{productCategoryId}/{manufacturerId}";
        public static final String FIND_AID_OUTPUT = "/api/orders/product/aid-output/{productCategoryId}/{manufacturerId}";
    }

    // HTTP 헤더 상수
    public static final class Headers {
        public static final String AUTHORIZATION = "Authorization";
        public static final String BEARER_PREFIX = "Bearer ";

        public static String createAuthHeader(String token) {
            return BEARER_PREFIX + token;
        }
    }

    // 테스트 결과 검증용 상수
    public static final class ResponseFields {
        public static final String RESULT = "$.result";
        public static final String CODE = "$.code";
        public static final String MESSAGE = "$.message";
        public static final String ORDERS_ID = "$.result.ordersId";
        public static final String ORDERS_ITEM_DOCUMENT_MAP = "$.result.ordersItemDocumentMap";
    }
}
