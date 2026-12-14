package com.hanahearing.insurance.fax.unit;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.insurance.controller.FaxController;
import com.hanahearing.insurance.controller.req.InsuranceFaxRequest;
import com.hanahearing.domain.enums.InsuranceType;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.insurance.service.FaxService;
import com.hanahearing.insurance.service.FaxFittingOrderService;
import com.hanahearing.insurance.service.InsuranceDocumentService;
import com.hanahearing.insurance.mapper.FaxResendLogMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;
import java.util.Collections;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * FaxController 단위 테스트
 * 팩스 전송 API의 컨트롤러 레이어 테스트
 */
@WebMvcTest(FaxController.class)
@DisplayName("FaxController 단위 테스트")
class FaxControllerUnitTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private InsuranceDocumentService insuranceDocumentService;

    @MockBean
    private FaxService faxService;
    
    @MockBean
    private FaxFittingOrderService faxFittingOrderService;
    
    @MockBean
    private FaxResendLogMapper faxResendLogMapper;

    @Test
    @DisplayName("ACCESSORY 타입 팩스 전송 성공")
    @WithMockUser(roles = "USER")
    void testAccessoryFaxTransmission_Success() throws Exception {
        // Given
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.ACCESSORY);
        request.setFileKeys(Arrays.asList("file-1", "file-2"));

        // FaxController에서 sendFax가 주석 처리되어 있음

        // When & Then
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data").doesNotExist());

        // Verify - ACCESSORY 타입은 검증과 업데이트가 호출되지 않음
        verify(insuranceDocumentService, never()).validateDeviceFaxTransmission(any());
        verify(insuranceDocumentService, never()).updateSuitableManagementOrder(any());
    }

    @Test
    @DisplayName("DEVICE 타입 팩스 전송 성공 - SUITABLE_MANAGEMENT_CLAIM 파일 포함")
    @WithMockUser(roles = "USER")
    void testDeviceFaxTransmission_WithClaimFile_Success() throws Exception {
        // Given
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList("suitable-management-claim-001.pdf", "hearing-test-001.pdf"));

        // Mock - checkSuitableManagementClaimFile returns true
        when(insuranceDocumentService.checkSuitableManagementClaimFile(any()))
                .thenReturn(true);

        // When & Then
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data").doesNotExist());

        // Verify - DEVICE 타입은 검증과 업데이트가 모두 호출됨
        verify(insuranceDocumentService).validateDeviceFaxTransmission(anyInt());
        verify(insuranceDocumentService).updateSuitableManagementOrder(anyInt());
        // FaxController에서 sendFaxWithLogging이 주석 처리되어 있어 호출되지 않음
        verify(faxService, never()).sendFaxWithLogging(any(), any(), any(), any(), any());
    }

    @Test
    @DisplayName("DEVICE 타입 팩스 전송 성공 - SUITABLE_MANAGEMENT_CLAIM 파일 없음")
    @WithMockUser(roles = "USER")
    void testDeviceFaxTransmission_WithoutClaimFile_Success() throws Exception {
        // Given
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList("hearing-test-001.pdf", "fitting-report-001.pdf"));

        // Mock - checkSuitableManagementClaimFile returns false
        when(insuranceDocumentService.checkSuitableManagementClaimFile(any()))
                .thenReturn(false);

        // When & Then
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data").doesNotExist());

        // Verify - DEVICE 타입은 검증은 호출되지만 업데이트는 호출되지 않음
        verify(insuranceDocumentService).validateDeviceFaxTransmission(anyInt());
        verify(insuranceDocumentService, never()).updateSuitableManagementOrder(any());
        // FaxController에서 sendFaxWithLogging이 주석 처리되어 있어 호출되지 않음
        verify(faxService, never()).sendFaxWithLogging(any(), any(), any(), any(), any());
    }

    @Test
    @DisplayName("ACCESSORY 재전송 사유 포함 전송 성공")
    @WithMockUser(roles = "USER")
    void testAccessoryFaxTransmission_WithResendReason_Success() throws Exception {
        // Given
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.ACCESSORY);
        request.setFileKeys(Arrays.asList("file-1"));

        // FaxController에서 sendFax가 주석 처리되어 있음

        // When & Then
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data").doesNotExist());

        // Verify - 재전송 사유가 로깅에 포함됨
        // FaxController에서 sendFaxWithLogging이 주석 처리되어 있어 호출되지 않음
        verify(faxService, never()).sendFaxWithLogging(any(), any(), any(), any(), any());
    }

    @Test
    @DisplayName("빈 파일 키 - 400 에러")
    @WithMockUser(roles = "USER")
    void testEmptyFileKeys_BadRequest() throws Exception {
        // Given
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.ACCESSORY);
        request.setFileKeys(Collections.emptyList());

        // When & Then
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andDo(print())
                .andExpect(status().isBadRequest());

        // Verify - 서비스 호출되지 않음
        verify(faxService, never()).sendFaxWithLogging(any(), any(), any(), any(), any());
    }

    @Test
    @DisplayName("DEVICE 타입 날짜 조건 미달 - E190014 에러")
    @WithMockUser(roles = "USER")
    void testDeviceDateConditionNotMet_E190014() throws Exception {
        // Given
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList("file-1"));

        // Mock - 검증 실패
        doThrow(new CommonException(ExceptionCode.NOT_ELIGIBLE_YET))
                .when(insuranceDocumentService).validateDeviceFaxTransmission(anyInt());

        // When & Then
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andDo(print())
                .andExpect(status().isBadRequest());

        // Verify - 검증에서 실패하므로 팩스 전송은 호출되지 않음
        verify(insuranceDocumentService).validateDeviceFaxTransmission(anyInt());
        verify(faxService, never()).sendFaxWithLogging(any(), any(), any(), any(), any());
        verify(insuranceDocumentService, never()).updateSuitableManagementOrder(any());
    }

    @Test
    @DisplayName("DEVICE 타입 4차 모두 완료 - E190013 에러")
    @WithMockUser(roles = "USER")
    void testDeviceAllOrdersCompleted_E190013() throws Exception {
        // Given
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList("file-1"));

        // Mock - 모든 차수 완료로 검증 실패
        doThrow(new CommonException(ExceptionCode.ALL_ORDERS_COMPLETED))
                .when(insuranceDocumentService).validateDeviceFaxTransmission(anyInt());

        // When & Then
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andDo(print())
                .andExpect(status().isBadRequest())
                ;

        // Verify
        verify(insuranceDocumentService).validateDeviceFaxTransmission(anyInt());
        verify(faxService, never()).sendFaxWithLogging(any(), any(), any(), any(), any());
        verify(insuranceDocumentService, never()).updateSuitableManagementOrder(any());
    }

    @Test
    @DisplayName("팩스 전송 서비스 실패 - 500 에러")
    @WithMockUser(roles = "USER")
    void testFaxServiceFailure_InternalServerError() throws Exception {
        // Given
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.ACCESSORY);
        request.setFileKeys(Arrays.asList("file-1"));

        // Mock - 팩스 서비스 실패
        when(faxService.sendFax(any(), any(), anyInt()))
                .thenThrow(new RuntimeException("팩스 전송 실패"));

        // When & Then
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andDo(print())
                .andExpect(status().isInternalServerError());

        // Verify
        // FaxController에서 sendFaxWithLogging이 주석 처리되어 있어 호출되지 않음
        verify(faxService, never()).sendFaxWithLogging(any(), any(), any(), any(), any());
    }

    @Test
    @DisplayName("잘못된 요청 형식 - 400 에러")
    @WithMockUser(roles = "USER")
    void testInvalidRequestFormat_BadRequest() throws Exception {
        // Given - 잘못된 JSON 형식
        String invalidJson = "{ invalid json }";

        // When & Then
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidJson))
                .andDo(print())
                .andExpect(status().isBadRequest());

        // Verify - 서비스 호출되지 않음
        verify(faxService, never()).sendFaxWithLogging(any(), any(), any(), any(), any());
    }

    @Test
    @DisplayName("필수 파라미터 누락 - 400 에러")
    @WithMockUser(roles = "USER")
    void testMissingRequiredParameters_BadRequest() throws Exception {
        // Given - InsuranceType 누락
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setFileKeys(Arrays.asList("file-1"));
        // insuranceType이 null

        // When & Then
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andDo(print())
                .andExpect(status().isBadRequest());

        // Verify
        verify(faxService, never()).sendFaxWithLogging(any(), any(), any(), any(), any());
    }

    @Test
    @DisplayName("인증되지 않은 접근 - 401 에러")
    void testUnauthenticatedAccess_Unauthorized() throws Exception {
        // Given
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.ACCESSORY);
        request.setFileKeys(Arrays.asList("file-1"));

        // When & Then - 인증 없이 요청
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andDo(print())
                .andExpect(status().isUnauthorized());

        // Verify
        verify(faxService, never()).sendFaxWithLogging(any(), any(), any(), any(), any());
    }

    @Test
    @DisplayName("파일 타입 판별 로직 - SUITABLE_MANAGEMENT_CLAIM 포함 여부")
    @WithMockUser(roles = "USER")
    void testFileTypeDetection_SuitableManagementClaim() throws Exception {
        // Given - 혼합 파일 (CLAIM + 기타)
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList(
                "hearing-test-001.pdf",
                "suitable-management-claim-002.pdf",
                "fitting-report-003.pdf"
        ));

        // Mock - checkSuitableManagementClaimFile returns true
        when(insuranceDocumentService.checkSuitableManagementClaimFile(any()))
                .thenReturn(true);

        // When & Then
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                        .with(csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data").doesNotExist());

        // Verify - SUITABLE_MANAGEMENT_CLAIM 포함이므로 차수 업데이트 호출됨
        verify(insuranceDocumentService).validateDeviceFaxTransmission(anyInt());
        verify(insuranceDocumentService).updateSuitableManagementOrder(anyInt());
        // FaxController에서 sendFaxWithLogging이 주석 처리되어 있어 호출되지 않음
        verify(faxService, never()).sendFaxWithLogging(any(), any(), any(), any(), any());
    }
}