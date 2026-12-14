package com.hanahearing.customer;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.hanahearing.domain.Audiogram;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import com.hanahearing.testsupport.IntegrationTestAuthSupport;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureWebMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.core.env.Environment;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

import java.time.LocalDate;

import static com.hanahearing.customer.AudiogramApiTestHelper.*;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * testuserSTORE 계정을 사용한 실제 시나리오 기반 오디오그램 API 테스트
 *
 * 실제 비즈니스 플로우를 시뮬레이션한 종합 시나리오 테스트
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureWebMvc
@ActiveProfiles("local")
@Transactional
@DisplayName("오디오그램 실제 시나리오 통합테스트")
class CustomerAudiogramRealScenarioTest {

    @Autowired
    private WebApplicationContext context;

    @Autowired
    private Environment environment;

    private MockMvc mockMvc;
    private ObjectMapper objectMapper;
    private String accessToken;

    @BeforeEach
    void setUp() throws Exception {
        mockMvc = MockMvcBuilders
                .webAppContextSetup(context)
                .apply(springSecurity())
                .build();

        objectMapper = new ObjectMapper();
        objectMapper.registerModule(new JavaTimeModule());
        accessToken =
                IntegrationTestAuthSupport.getTestuserStoreAccessToken(
                        mockMvc, IntegrationTestAuthSupport.contextPathFromEnvironment(environment));
    }

    @Test
    @DisplayName("완전한 오디오그램 CRUD 시나리오")
    void completeAudiogramCrudScenario() throws Exception {
        // 1. 기존 오디오그램 목록 조회 (빈 상태일 수 있음)
        mockMvc.perform(get(ApiPaths.AUDIOGRAM_LIST, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath(ResponseFields.CODE).value("0000"))
                .andExpect(jsonPath(ResponseFields.RESULT).isArray());

        // 2. 디폴트 오디오그램 조회 (있을 수도 없을 수도 있음)
        mockMvc.perform(get(ApiPaths.AUDIOGRAM_DEFAULT, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken)))
                .andDo(print())
                .andExpect(status().isOk());

        // 3. 새 오디오그램 생성
        Audiogram newAudiogram = AudiogramFixtures.createCompleteAudiogram();
        newAudiogram.setRemark("시나리오 테스트 - 첫 번째 검사");

        mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(newAudiogram)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath(ResponseFields.CODE).value("0000"));

        // 4. 목록 재조회 (새로 생성된 데이터 확인)
        mockMvc.perform(get(ApiPaths.AUDIOGRAM_LIST, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath(ResponseFields.CODE).value("0000"))
                .andExpect(jsonPath(ResponseFields.RESULT).isArray());

        // 5. 기존 오디오그램 수정 (ID 1 가정)
        Audiogram updatedAudiogram = AudiogramFixtures.createCompleteAudiogram();
        updatedAudiogram.setRemark("시나리오 테스트 - 재검사 결과");
        updatedAudiogram.setInspectDt(LocalDate.now().minusDays(1));

        mockMvc.perform(put(ApiPaths.AUDIOGRAM_UPDATE, TestCustomers.VALID_CUSTOMER_ID, 1L)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(updatedAudiogram)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath(ResponseFields.CODE).value("0000"));;
    }

    @Test
    @DisplayName("청력 검사 이력 관리 시나리오")
    void hearingTestHistoryManagementScenario() throws Exception {
        // 1. 초기 청력 검사 결과 저장
        Audiogram initialTest = createInitialHearingTest();

        mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(initialTest)))
                .andDo(print())
                .andExpect(status().isOk());

        // 2. 3개월 후 재검사 결과 저장
        Audiogram followUpTest = createFollowUpHearingTest();

        mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(followUpTest)))
                .andDo(print())
                .andExpect(status().isOk());

        // 3. 보청기 착용 후 FF 검사 결과 저장
        Audiogram aidedTest = createAidedHearingTest();

        mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(aidedTest)))
                .andDo(print())
                .andExpect(status().isOk());

        // 4. 전체 검사 이력 조회
        mockMvc.perform(get(ApiPaths.AUDIOGRAM_LIST, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath(ResponseFields.CODE).value("0000"))
                .andExpect(jsonPath(ResponseFields.RESULT).isArray());
    }

    @Test
    @DisplayName("보청기 피팅 과정 시나리오")
    void hearingAidFittingScenario() throws Exception {
        // 1. 피팅 전 최종 청력 검사
        Audiogram preFittingTest = createPreFittingTest();

        mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(preFittingTest)))
                .andDo(print())
                .andExpect(status().isOk());

        // 2. 1차 피팅 후 실이 측정
        Audiogram firstFittingTest = createFirstFittingTest();

        mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(firstFittingTest)))
                .andDo(print())
                .andExpect(status().isOk());

        // 3. 2차 피팅 (조정 후) 실이 측정
        Audiogram secondFittingTest = createSecondFittingTest();

        mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(secondFittingTest)))
                .andDo(print())
                .andExpect(status().isOk());

        // 4. 최종 피팅 완료 후 검증 측정
        Audiogram finalFittingTest = createFinalFittingTest();

        mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(finalFittingTest)))
                .andDo(print())
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("데이터 검증 및 보정 시나리오")
    void dataValidationAndCorrectionScenario() throws Exception {
        // 1. 잘못된 데이터가 포함된 오디오그램 저장 시도
        Audiogram invalidDataTest = createInvalidDataTest();

        mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidDataTest)))
                .andDo(print())
                .andExpect(status().isOk()); // cleanupGraphData로 정리됨

        // 2. 보정된 데이터로 수정
        Audiogram correctedDataTest = createCorrectedDataTest();

        mockMvc.perform(put(ApiPaths.AUDIOGRAM_UPDATE, TestCustomers.VALID_CUSTOMER_ID, 1L)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(correctedDataTest)))
                .andDo(print())
                .andExpect(status().isOk());
    }

    @Test
    @DisplayName("빈 데이터 저장 및 기본값 검증 시나리오")
    void emptyDataSaveAndDefaultValueValidationScenario() throws Exception {
        // 1. 빈 데이터로 오디오그램 저장
        mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath(ResponseFields.CODE).value("0000"));

        // 2. 저장된 오디오그램 조회하여 디폴트값 검증
        mockMvc.perform(get(ApiPaths.AUDIOGRAM_DEFAULT, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath(ResponseFields.CODE).value("0000"))
                .andExpect(jsonPath(ResponseFields.RESULT).exists())
                // 기본값 검증
                .andExpect(jsonPath("$.result.rSrt").value(0.0))
                .andExpect(jsonPath("$.result.lSrt").value(0.0))
                .andExpect(jsonPath("$.result.rMcl").value(0.0))
                .andExpect(jsonPath("$.result.lMcl").value(0.0))
                .andExpect(jsonPath("$.result.rUcl").value(0.0))
                .andExpect(jsonPath("$.result.lUcl").value(0.0))
                .andExpect(jsonPath("$.result.rClick").value(",,,,,,,,,,"))
                .andExpect(jsonPath("$.result.lClick").value(",,,,,,,,,,"))
                .andExpect(jsonPath("$.result.remark").value(""));

        // 3. 오디오그램 목록 조회하여 저장된 데이터 확인
        mockMvc.perform(get(ApiPaths.AUDIOGRAM_LIST, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath(ResponseFields.CODE).value("0000"))
                .andExpect(jsonPath(ResponseFields.RESULT).isArray())
                .andExpect(jsonPath("$.result[0]").exists());
    }

    @Test
    @DisplayName("복합 난청 케이스 시나리오")
    void complexHearingLossScenario() throws Exception {
        // 1. 혼합성 난청 케이스
        Audiogram mixedHearingLoss = createMixedHearingLossTest();

        mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(mixedHearingLoss)))
                .andDo(print())
                .andExpect(status().isOk());

        // 2. 마스킹이 필요한 케이스
        Audiogram maskingRequiredTest = createMaskingRequiredTest();

        mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(maskingRequiredTest)))
                .andDo(print())
                .andExpect(status().isOk());

        // 3. 고도난청 케이스
        Audiogram severeHearingLoss = createSevereHearingLossTest();

        mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                        .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(severeHearingLoss)))
                .andDo(print())
                .andExpect(status().isOk());
    }

    // 청력 검사 이력 관리 시나리오용 헬퍼 메서드들
    private Audiogram createInitialHearingTest() {
        return Audiogram.builder()
                .inspectDt(LocalDate.now().minusMonths(6))
                .remark("초진 - 양측 경도 난청 소견")
                .rSrt(20.0)
                .lSrt(25.0)
                .rMcl(80.0)
                .lMcl(85.0)
                .rClick("15,20,25,30,35,40,45,50,55,60,65")
                .lClick("20,25,30,35,40,45,50,55,60,65,70")
                .rShiftClick("10,15,20,25,30,35,40,45,50,55,60")
                .lShiftClick("15,20,25,30,35,40,45,50,55,60,65")
                .build();
    }

    private Audiogram createFollowUpHearingTest() {
        return Audiogram.builder()
                .inspectDt(LocalDate.now().minusMonths(3))
                .remark("재검사 - 중등도 난청으로 진행")
                .rSrt(35.0)
                .lSrt(40.0)
                .rMcl(90.0)
                .lMcl(95.0)
                .rClick("25,30,35,45,50,55,60,65,70,75,80")
                .lClick("30,35,40,50,55,60,65,70,75,80,85")
                .rShiftClick("20,25,30,40,45,50,55,60,65,70,75")
                .lShiftClick("25,30,35,45,50,55,60,65,70,75,80")
                .build();
    }

    private Audiogram createAidedHearingTest() {
        return Audiogram.builder()
                .inspectDt(LocalDate.now().minusDays(30))
                .remark("보청기 착용 후 FF 측정")
                .rSrt(35.0)
                .lSrt(40.0)
                .rMcl(90.0)
                .lMcl(95.0)
                .rClick("25,30,35,45,50,55,60,65,70,75,80")
                .lClick("30,35,40,50,55,60,65,70,75,80,85")
                .rFf("35,40,45,50,55,60,65,70,75,80,85")
                .lFf("40,45,50,55,60,65,70,75,80,85,90")
                .build();
    }

    // 보청기 피팅 과정 시나리오용 헬퍼 메서드들
    private Audiogram createPreFittingTest() {
        return Audiogram.builder()
                .inspectDt(LocalDate.now().minusDays(7))
                .remark("보청기 피팅 전 최종 검사")
                .rSrt(40.0)
                .lSrt(45.0)
                .rMcl(95.0)
                .lMcl(100.0)
                .rUcl(110.0)
                .lUcl(115.0)
                .rClick("30,35,40,50,55,60,65,70,75,80,85")
                .lClick("35,40,45,55,60,65,70,75,80,85,90")
                .build();
    }

    private Audiogram createFirstFittingTest() {
        return Audiogram.builder()
                .inspectDt(LocalDate.now().minusDays(6))
                .remark("1차 피팅 - 초기 설정")
                .rSrt(40.0)
                .lSrt(45.0)
                .rClick("30,35,40,50,55,60,65,70,75,80,85")
                .lClick("35,40,45,55,60,65,70,75,80,85,90")
                .rFf("45,50,55,60,65,70,75,80,85,90,95")
                .lFf("50,55,60,65,70,75,80,85,90,95,100")
                .build();
    }

    private Audiogram createSecondFittingTest() {
        return Audiogram.builder()
                .inspectDt(LocalDate.now().minusDays(5))
                .remark("2차 피팅 - 게인 조정 후")
                .rSrt(40.0)
                .lSrt(45.0)
                .rClick("30,35,40,50,55,60,65,70,75,80,85")
                .lClick("35,40,45,55,60,65,70,75,80,85,90")
                .rFf("40,45,50,55,60,65,70,75,80,85,90")
                .lFf("45,50,55,60,65,70,75,80,85,90,95")
                .build();
    }

    private Audiogram createFinalFittingTest() {
        return Audiogram.builder()
                .inspectDt(LocalDate.now().minusDays(1))
                .remark("최종 피팅 완료 - 목표치 달성")
                .rSrt(40.0)
                .lSrt(45.0)
                .rClick("30,35,40,50,55,60,65,70,75,80,85")
                .lClick("35,40,45,55,60,65,70,75,80,85,90")
                .rFf("35,40,45,50,55,60,65,70,75,80,85")
                .lFf("40,45,50,55,60,65,70,75,80,85,90")
                .build();
    }

    // 데이터 검증 및 보정 시나리오용 헬퍼 메서드들
    private Audiogram createInvalidDataTest() {
        return Audiogram.builder()
                .inspectDt(LocalDate.now())
                .remark("특수문자 제거 테스트")
                .rClick("10abc,20def,30!@#,40$%^,50&*(),60,70,80,90,100,110")
                .lClick("15xyz,25qwe,35asd,45zxc,55,65,75,85,95,105,115")
                .build();
    }

    private Audiogram createCorrectedDataTest() {
        return Audiogram.builder()
                .inspectDt(LocalDate.now())
                .remark("보정된 데이터")
                .rClick("10,20,30,40,50,60,70,80,90,100,110")
                .lClick("15,25,35,45,55,65,75,85,95,105,115")
                .build();
    }

    // 복합 난청 케이스 시나리오용 헬퍼 메서드들
    private Audiogram createMixedHearingLossTest() {
        return Audiogram.builder()
                .inspectDt(LocalDate.now())
                .remark("혼합성 난청 - 기도골도차 현저")
                .rSrt(50.0)
                .lSrt(45.0)
                .rClick("40,45,50,60,65,70,75,80,85,90,95")
                .lClick("35,40,45,55,60,65,70,75,80,85,90")
                .rShiftClick("25,30,35,40,45,50,55,60,65,70,75")
                .lShiftClick("20,25,30,35,40,45,50,55,60,65,70")
                .build();
    }

    private Audiogram createMaskingRequiredTest() {
        return Audiogram.builder()
                .inspectDt(LocalDate.now())
                .remark("마스킹 적용 검사")
                .rSrt(70.0)
                .lSrt(30.0)
                .rClick("60,65,70,80,85,90,95,100,105,110,115")
                .lClick("25,30,35,40,45,50,55,60,65,70,75")
                .rClickMasking("65,70,75,85,90,95,100,105,110,115,120")
                .lClickMasking("30,35,40,45,50,55,60,65,70,75,80")
                .build();
    }

    private Audiogram createSevereHearingLossTest() {
        return Audiogram.builder()
                .inspectDt(LocalDate.now())
                .remark("양측 고도 난청")
                .rSrt(80.0)
                .lSrt(85.0)
                .rMcl(110.0)
                .lMcl(115.0)
                .rClick("70,75,80,90,95,100,105,110,115,120,125")
                .lClick("75,80,85,95,100,105,110,115,120,125,130")
                .rShiftClick("65,70,75,85,90,95,100,105,110,115,120")
                .lShiftClick("70,75,80,90,95,100,105,110,115,120,125")
                .build();
    }
}
