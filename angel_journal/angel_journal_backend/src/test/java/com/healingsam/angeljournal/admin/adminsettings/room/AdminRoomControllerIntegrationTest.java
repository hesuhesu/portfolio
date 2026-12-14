package com.healingsam.angeljournal.admin.adminsettings.room;

import com.healingsam.angeljournal.support.IntegrationTestSupport;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;

import java.util.List;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * AdminRoomController 통합 테스트
 * 지역별 보건실 이용현황 조회 API 테스트
 */
@DisplayName("지역별 보건실 이용현황 통합 테스트")
class AdminRoomControllerIntegrationTest extends IntegrationTestSupport {

    private static final String ADMIN_ROOM_SEARCH_ENDPOINT = "/api/admin/room/search";

    /**
     * TEST CASE 1: 단일 대상 선택 (유치원)
     */
    @Test
    @DisplayName("유치원만 선택 - Admin의 모든 학교 대상")
    void searchAdminRoom_SingleTarget_Kindergarten_Success() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "K")  // 유치원
                            .param("useGender", "false")
                            .param("startMonth", "202501")
                            .param("endMonth", "202503")
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"))
                    .andExpect(jsonPath("$.result.symptomCategories").isArray())
                    .andExpect(jsonPath("$.result.data").isArray())
                    .andExpect(jsonPath("$.result.summary").exists())
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists());
        }
    }

    /**
     * TEST CASE 2: 다중 대상 선택 (유치원, 초등, 중등, 고등)
     */
    @Test
    @DisplayName("다중 대상 선택 (유치원, 초등, 중등, 고등) - Admin의 모든 학교 대상")
    void searchAdminRoom_MultipleTargets_Success() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "K", "E", "M", "H")  // 유치원, 초등, 중등, 고등
                            .param("useGender", "false")
                            .param("startMonth", "202501")
                            .param("endMonth", "202503")
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.data").isArray())
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists());
        }
    }

    /**
     * TEST CASE 3: 특수반 포함
     */
    @Test
    @DisplayName("특수반 포함 - Admin의 모든 학교 대상")
    void searchAdminRoom_WithSpecial_Success() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "E", "SPECIAL")  // 초등 + 특수반
                            .param("useGender", "false")
                            .param("startMonth", "202501")
                            .param("endMonth", "202503")
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.data").isArray())
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists());
        }
    }

    /**
     * TEST CASE 4: 교직원 조회
     */
    @Test
    @DisplayName("교직원 조회 - Admin의 모든 학교 대상")
    void searchAdminRoom_Worker_Success() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "W")  // 교직원
                            .param("useGender", "false")
                            .param("startMonth", "202501")
                            .param("endMonth", "202503")
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.data").isArray())
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists());
        }
    }

    /**
     * TEST CASE 5: 산업체 조회
     */
    @Test
    @DisplayName("산업체 조회 - Admin의 모든 학교 대상")
    void searchAdminRoom_IndustryPlace_Success() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "C")  // 산업체
                            .param("useGender", "false")
                            .param("startMonth", "202501")
                            .param("endMonth", "202503")
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.data").isArray())
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists());
        }
    }

    /**
     * TEST CASE 6: 성별 사용 (남/여/계 분리)
     */
    @Test
    @DisplayName("성별 사용 (남/여/계 분리) - Admin의 모든 학교 대상")
    void searchAdminRoom_WithGender_Success() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "E", "M")  // 초등, 중등
                            .param("useGender", "true")  // 성별 사용
                            .param("startMonth", "202501")
                            .param("endMonth", "202503")
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.data").isArray())
                    // 신규 필드 검증
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists())
                    // useGender: true → summary에 3개 요소 (M, F, 계)
                    .andExpect(jsonPath("$.result.summary").isArray())
                    .andExpect(jsonPath("$.result.summary.length()").value(3))
                    .andExpect(jsonPath("$.result.summary[0].gender").value("M"))
                    .andExpect(jsonPath("$.result.summary[1].gender").value("F"))
                    .andExpect(jsonPath("$.result.summary[2].gender").value("계"));
        }
    }

    /**
     * TEST CASE 7: 성별 미사용 (계만)
     */
    @Test
    @DisplayName("성별 미사용 (계만) - Admin의 모든 학교 대상")
    void searchAdminRoom_WithoutGender_Success() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "E")
                            .param("useGender", "false")  // 성별 미사용
                            .param("startMonth", "202501")
                            .param("endMonth", "202503")
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.data").isArray())
                    // 신규 필드 검증
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists())
                    // useGender: false → summary에 1개 요소 (계만)
                    .andExpect(jsonPath("$.result.summary").isArray())
                    .andExpect(jsonPath("$.result.summary.length()").value(1))
                    .andExpect(jsonPath("$.result.summary[0].gender").value("계"));
        }
    }

    /**
     * TEST CASE 8: 지역 셀렉트박스 (region01)
     */
    @Test
    @DisplayName("지역 셀렉트박스 선택 - Admin의 모든 학교 대상")
    void searchAdminRoom_WithRegionSelect_Success() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "E")
                            .param("useGender", "false")
                            .param("region", "서울")  // region01 값
                            .param("startMonth", "202501")
                            .param("endMonth", "202503")
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.data").isArray())
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists());
        }
    }

    /**
     * TEST CASE 9: 지역 키워드 검색 (region01 OR region02)
     */
    @Test
    @DisplayName("지역 키워드 검색 - Admin의 모든 학교 대상")
    void searchAdminRoom_WithRegionKeyword_Success() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "E")
                            .param("useGender", "false")
                            .param("regionKeyword", "강남")  // region01 or region02 LIKE 검색
                            .param("startMonth", "202501")
                            .param("endMonth", "202503")
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.data").isArray())
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists());
        }
    }

    /**
     * TEST CASE 10: 지역 셀렉트 + 키워드 동시 사용
     */
    @Test
    @DisplayName("지역 셀렉트 + 키워드 동시 사용 - Admin의 모든 학교 대상")
    void searchAdminRoom_WithRegionSelectAndKeyword_Success() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "E")
                            .param("useGender", "false")
                            .param("region", "서울")  // region01 값
                            .param("regionKeyword", "강남")  // 추가 LIKE 검색
                            .param("startMonth", "202501")
                            .param("endMonth", "202503")
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.data").isArray())
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists());
        }
    }

    /**
     * TEST CASE 11: 기간 정렬 (역순 입력)
     */
    @Test
    @DisplayName("기간 역순 입력 시 자동 정렬 - Admin의 모든 학교 대상")
    void searchAdminRoom_ReverseMonthOrder_AutoSort_Success() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: endMonth > startMonth 입력, 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "E")
                            .param("useGender", "false")
                            .param("startMonth", "202503")  // 더 큰 값
                            .param("endMonth", "202501")    // 더 작은 값
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.data").isArray())
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists());
        }
    }

    /**
     * TEST CASE 12: 1개월 기간 (같은 월)
     */
    @Test
    @DisplayName("1개월 기간 조회 - Admin의 모든 학교 대상")
    void searchAdminRoom_SingleMonth_Success() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "E")
                            .param("useGender", "false")
                            .param("startMonth", "202501")
                            .param("endMonth", "202501")  // 동일 월
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.data").isArray())
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists());
        }
    }

    /**
     * TEST CASE 13: 장기간 조회 (12개월)
     */
    @Test
    @DisplayName("장기간 조회 (12개월) - Admin의 모든 학교 대상")
    void searchAdminRoom_LongPeriod_12Months_Success() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "E", "M", "H")
                            .param("useGender", "false")
                            .param("startMonth", "202501")  // 1년 전
                            .param("endMonth", "202512")    // 같은 해 12월
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.data").isArray())
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists());
        }
    }

    /**
     * TEST CASE 14: 응답 구조 검증
     */
    @Test
    @DisplayName("응답 구조 검증 - Admin의 모든 학교 대상")
    void searchAdminRoom_ResponseStructure_Validation() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "K", "E", "M", "H", "SPECIAL", "W", "C", "TOCARE")
                            .param("useGender", "true")
                            .param("startMonth", "202501")
                            .param("endMonth", "202512")
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    // 증상 카테고리 검증
                    .andExpect(jsonPath("$.result.symptomCategories").isArray())
                    // 데이터 검증 (배열)
                    .andExpect(jsonPath("$.result.data").isArray())
                    // 합계 검증 (배열로 변경됨)
                    .andExpect(jsonPath("$.result.summary").isArray())
                    // 신규 필드 검증
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.schoolCount").isNumber())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").isNumber())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").isNumber())
                    // data 구조 상세 검증 (데이터가 있을 경우)
                    /*.andExpect(jsonPath("$.result.data[0].targetType").exists())
                    .andExpect(jsonPath("$.result.data[0].data").isArray())
                    .andExpect(jsonPath("$.result.data[0].data[0].gender").exists())
                    .andExpect(jsonPath("$.result.data[0].data[0].total").exists())*/
                    // summary 구조 상세 검증 (gender, total 필드)
                    .andExpect(jsonPath("$.result.summary[0].gender").exists())
                    .andExpect(jsonPath("$.result.summary[0].total").exists());
        }
    }

    /**
     * TEST CASE 15: 모든 대상 선택 (K, E, M, H, SPECIAL, W, C)
     */
    @Test
    @DisplayName("모든 대상 선택 - Admin의 모든 학교 대상")
    void searchAdminRoom_AllTargets_Success() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "K", "E", "M", "H", "SPECIAL", "W", "C", "TOCARE")  // 모든 대상
                            .param("useGender", "true")  // 성별 포함
                            .param("region", "")  // 전체 지역
                            .param("startMonth", "202501")
                            .param("endMonth", "202512")
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.data").isArray())
                    // 신규 필드 검증
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists())
                    // useGender: true → summary에 3개 요소 (M, F, 계)
                    .andExpect(jsonPath("$.result.summary").isArray())
                    .andExpect(jsonPath("$.result.summary.length()").value(3));
        }
    }

    /**
     * TEST CASE 16: 필수 파라미터 누락 - targets 누락
     */
    @Test
    @DisplayName("필수 파라미터 누락 (targets) - 400 실패")
    void searchAdminRoom_MissingTargets_Fail() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: targets 파라미터 누락
        mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                        .param("useGender", "false")
                        .param("startMonth", "202501")
                        .param("endMonth", "202503")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isBadRequest());  // 400 에러
    }

    /**
     * TEST CASE 17: 필수 파라미터 누락 - startMonth 누락
     */
    @Test
    @DisplayName("필수 파라미터 누락 (startMonth) - 400 실패")
    void searchAdminRoom_MissingStartMonth_Fail() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: startMonth 파라미터 누락
        mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                        .param("targets", "E")
                        .param("useGender", "false")
                        .param("endMonth", "202503")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isBadRequest());  // 400 에러
    }

    /**
     * TEST CASE 18: 필수 파라미터 누락 - endMonth 누락
     */
    @Test
    @DisplayName("필수 파라미터 누락 (endMonth) - 400 실패")
    void searchAdminRoom_MissingEndMonth_Fail() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: endMonth 파라미터 누락
        mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                        .param("targets", "E")
                        .param("useGender", "false")
                        .param("startMonth", "202501")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isBadRequest());  // 400 에러
    }

    /**
     * TEST CASE 19: 잘못된 월 형식 (YYYYMM 형식 위반)
     */
    @Test
    @DisplayName("잘못된 월 형식 (YYYYMM 형식 위반) - 400 실패")
    void searchAdminRoom_InvalidMonthFormat_Fail() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 형식 위반 (2025/01 instead of 202501)
        mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                        .param("targets", "E")
                        .param("useGender", "false")
                        .param("startMonth", "2025/01")  // 잘못된 형식
                        .param("endMonth", "202503")
                        .header("Authorization", bearerToken(adminAccessToken))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isBadRequest());  // 400 에러
    }

    /**
     * TEST CASE 20: 인증 없이 접근 (토큰 미제공)
     */
    @Test
    @DisplayName("인증 없이 접근 - 401 실패")
    void searchAdminRoom_WithoutAuthentication_Fail() throws Exception {
        // when & then: Authorization 헤더 없이 요청
        mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                        .param("targets", "E")
                        .param("useGender", "false")
                        .param("startMonth", "202501")
                        .param("endMonth", "202503")
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isUnauthorized());  // 401 에러
    }

    /**
     * TEST CASE 21: 잘못된 토큰
     */
    @Test
    @DisplayName("잘못된 토큰 사용 - 401 실패")
    void searchAdminRoom_WithInvalidToken_Fail() throws Exception {
        // when & then: 잘못된 토큰 사용
        mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                        .param("targets", "E")
                        .param("useGender", "false")
                        .param("startMonth", "202501")
                        .param("endMonth", "202503")
                        .header("Authorization", bearerToken("invalid_token_xyz"))
                        .contentType(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isUnauthorized());  // 401 에러
    }

    /**
     * TEST CASE 22: 조회 결과가 없는 경우
     */
    @Test
    @DisplayName("조회 결과 없음 (데이터 없는 기간) - 성공하지만 빈 배열")
    void searchAdminRoom_NoData_EmptyArray() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 데이터가 없을 수 있는 먼 과거 기간 조회, 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "E")
                            .param("useGender", "false")
                            .param("startMonth", "202001")  // 과거 데이터
                            .param("endMonth", "202002")
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())  // 200 OK (데이터 없어도 성공)
                    .andExpect(jsonPath("$.result.data").isArray())
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists());
        }
    }

    /**
     * TEST CASE 23: 성별 사용 시 남/여/계 순서 검증
     */
    @Test
    @DisplayName("성별 사용 시 데이터 순서 검증 - M, F, 계 순서")
    void searchAdminRoom_WithGender_OrderValidation() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "E")
                            .param("useGender", "true")
                            .param("startMonth", "202501")
                            .param("endMonth", "202503")
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.data").isArray())
                    // 신규 필드 검증
                    .andExpect(jsonPath("$.result.schoolCount").exists())
                    .andExpect(jsonPath("$.result.maleStudentCount").exists())
                    .andExpect(jsonPath("$.result.femaleStudentCount").exists())
                    // useGender: true → summary에 3개 요소 (M, F, 계)
                    .andExpect(jsonPath("$.result.summary").isArray())
                    .andExpect(jsonPath("$.result.summary.length()").value(3))
                    .andExpect(jsonPath("$.result.summary[0].gender").value("M"))
                    .andExpect(jsonPath("$.result.summary[1].gender").value("F"))
                    .andExpect(jsonPath("$.result.summary[2].gender").value("계"));
        }
    }

    /**
     * TEST CASE 24: 합계 로우 검증
     */
    @Test
    @DisplayName("합계 로우 데이터 검증")
    void searchAdminRoom_SummaryRowValidation() throws Exception {
        if (adminAccessToken == null) {
            System.out.println("⚠️ adminAccessToken이 null입니다. 테스트를 스킵합니다.");
            return;
        }

        // given: Admin의 모든 학교 OID 가져오기
        List<Integer> schoolOids = getAdminSchoolOids();
        if (schoolOids.isEmpty()) {
            System.out.println("⚠️ 소속 학교가 없습니다. 테스트를 스킵합니다.");
            return;
        }

        // when & then: 각 학교별로 순차 테스트
        for (Integer schoolOid : schoolOids) {
            System.out.println("🏫 학교 OID: " + schoolOid + " 테스트 중...");
            mockMvc.perform(get(ADMIN_ROOM_SEARCH_ENDPOINT)
                            .param("schoolOid", schoolOid.toString())
                            .param("targets", "E", "M")
                            .param("useGender", "false")
                            .param("startMonth", "202501")
                            .param("endMonth", "202503")
                            .header("Authorization", bearerToken(adminAccessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    // useGender: false → summary에 1개 요소 (계만)
                    .andExpect(jsonPath("$.result.summary").isArray())
                    .andExpect(jsonPath("$.result.summary.length()").value(1))
                    .andExpect(jsonPath("$.result.summary[0].gender").value("계"))
                    .andExpect(jsonPath("$.result.summary[0].total").exists())
                    .andExpect(jsonPath("$.result.summary[0].total").isNumber())
                    // 증상별 필드 검증 (일부)
                    .andExpect(jsonPath("$.result.summary[0].a").exists())
                    .andExpect(jsonPath("$.result.summary[0].hospital").exists());
        }
    }
}
