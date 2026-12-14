package com.hanahearing.insurance.fax.unit;

import com.hanahearing.domain.InsuranceDocument;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.insurance.device.mapper.InsuranceDeviceFileMapper;
import com.hanahearing.insurance.mapper.InsuranceDocumentMapper;
import com.hanahearing.insurance.service.InsuranceDocumentService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/**
 * InsuranceDocumentService 단위 테스트
 * 팩스 전송 검증 로직과 적합관리 차수 업데이트 로직을 중심으로 테스트
 */
@ExtendWith(MockitoExtension.class)
@DisplayName("InsuranceDocumentService 단위 테스트")
class InsuranceDocumentServiceUnitTest {

    @Mock
    private InsuranceDocumentMapper insuranceDocumentMapper;

    @Mock
    private InsuranceDeviceFileMapper insuranceDeviceFileMapper;

    @InjectMocks
    private InsuranceDocumentService service;

    @Nested
    @DisplayName("validateDeviceFaxTransmission 테스트")
    class ValidateDeviceFaxTransmissionTest {

        @Test
        @DisplayName("1차 미제출 - 판매일로부터 1년 미만 - E190014 예외")
        void test_1차_날짜조건_미만족() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(null)
                    .submitChecked1(null)
                    .build();

            LocalDate saleDate = LocalDate.now().minusMonths(6); // 6개월 전

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);
            when(insuranceDocumentMapper.getSaleDateByInsuranceId(1)).thenReturn(saleDate);

            // When & Then
            CommonException exception = assertThrows(CommonException.class, () -> {
                service.validateDeviceFaxTransmission(insuranceId);
            });

            assertEquals(ExceptionCode.NOT_ELIGIBLE_YET.getCode(), exception.getCode());
        }

        @Test
        @DisplayName("1차 미제출 - 판매일로부터 1년 이상 - 검증 통과")
        void test_1차_날짜조건_만족() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(null)
                    .submitChecked1(null)
                    .build();

            LocalDate saleDate = LocalDate.now().minusMonths(13); // 13개월 전

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);
            when(insuranceDocumentMapper.getSaleDateByInsuranceId(1)).thenReturn(saleDate);

            // When & Then - 예외 발생하지 않음
            assertDoesNotThrow(() -> {
                service.validateDeviceFaxTransmission(insuranceId);
            });
        }

        @Test
        @DisplayName("2차 전송 - 1차 제출일로부터 1년 이상 - 검증 통과")
        void test_2차_전송가능() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(LocalDate.now().minusMonths(13)) // 13개월 전
                    .submitChecked1("Y")
                    .submitDt2(null)
                    .build();

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);

            // When & Then - 예외 발생하지 않음
            assertDoesNotThrow(() -> {
                service.validateDeviceFaxTransmission(insuranceId);
            });
        }

        @Test
        @DisplayName("2차 전송 - 1차 제출일로부터 1년 미만 - E190014 예외")
        void test_2차_날짜조건_미만족() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(LocalDate.now().minusMonths(6)) // 6개월 전
                    .submitChecked1("Y")
                    .submitDt2(null)
                    .build();

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);

            // When & Then
            CommonException exception = assertThrows(CommonException.class, () -> {
                service.validateDeviceFaxTransmission(insuranceId);
            });

            assertEquals(ExceptionCode.NOT_ELIGIBLE_YET.getCode(), exception.getCode());
        }

        @Test
        @DisplayName("3차 전송 - 2차 제출일로부터 1년 이상 - 검증 통과")
        void test_3차_전송가능() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(LocalDate.now().minusMonths(25))
                    .submitChecked1("Y")
                    .submitDt2(LocalDate.now().minusMonths(13)) // 13개월 전
                    .submitChecked2("Y")
                    .submitDt3(null)
                    .build();

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);

            // When & Then - 예외 발생하지 않음
            assertDoesNotThrow(() -> {
                service.validateDeviceFaxTransmission(insuranceId);
            });
        }

        @Test
        @DisplayName("4차 전송 - 3차 제출일로부터 1년 이상 - 검증 통과")
        void test_4차_전송가능() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(LocalDate.now().minusMonths(37))
                    .submitChecked1("Y")
                    .submitDt2(LocalDate.now().minusMonths(25))
                    .submitChecked2("Y")
                    .submitDt3(LocalDate.now().minusMonths(13)) // 13개월 전
                    .submitChecked3("Y")
                    .submitDt4(null)
                    .build();

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);

            // When & Then - 예외 발생하지 않음
            assertDoesNotThrow(() -> {
                service.validateDeviceFaxTransmission(insuranceId);
            });
        }

        @Test
        @DisplayName("4차 완료 후 전송 시도 - E190013 예외")
        void test_4차완료후_전송시도() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(LocalDate.now().minusMonths(37))
                    .submitChecked1("Y")
                    .submitDt2(LocalDate.now().minusMonths(25))
                    .submitChecked2("Y")
                    .submitDt3(LocalDate.now().minusMonths(13))
                    .submitChecked3("Y")
                    .submitDt4(LocalDate.now().minusMonths(1))
                    .submitChecked4("Y")
                    .build();

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);

            // When & Then
            CommonException exception = assertThrows(CommonException.class, () -> {
                service.validateDeviceFaxTransmission(insuranceId);
            });

            assertEquals(ExceptionCode.ALL_ORDERS_COMPLETED.getCode(), exception.getCode());
        }

        @Test
        @DisplayName("판매일 정보 없는 경우 - 예외 발생")
        void test_판매일정보없음() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(null)
                    .submitChecked1(null)
                    .build();

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);
            when(insuranceDocumentMapper.getSaleDateByInsuranceId(1)).thenReturn(null);

            // When & Then
            assertThrows(CommonException.class, () -> {
                service.validateDeviceFaxTransmission(insuranceId);
            });
        }
    }

    @Nested
    @DisplayName("updateSuitableManagementOrder 테스트")
    class UpdateSuitableManagementOrderTest {

        @Test
        @DisplayName("1차 미확인 상태에서 1차 업데이트")
        void test_1차_업데이트() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(LocalDate.of(2024, 1, 1))
                    .submitChecked1("N")  // 미확인
                    .build();

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);

            // When
            service.updateSuitableManagementOrder(insuranceId);

            // Then
            verify(insuranceDocumentMapper).updateSubmitDt1(eq(insuranceId), eq(LocalDate.now()));
            verify(insuranceDocumentMapper, never()).updateSubmitDt2(any(), any());
            verify(insuranceDocumentMapper, never()).updateSubmitDt3(any(), any());
            verify(insuranceDocumentMapper, never()).updateSubmitDt4(any(), any());
        }

        @Test
        @DisplayName("1차 완료, 2차 null일 때 2차 업데이트")
        void test_2차_업데이트() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(LocalDate.of(2024, 1, 1))
                    .submitChecked1("Y")  // 완료
                    .submitDt2(null)
                    .build();

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);

            // When
            service.updateSuitableManagementOrder(insuranceId);

            // Then
            verify(insuranceDocumentMapper, never()).updateSubmitDt1(any(), any());
            verify(insuranceDocumentMapper).updateSubmitDt2(eq(insuranceId), eq(LocalDate.now()));
            verify(insuranceDocumentMapper, never()).updateSubmitDt3(any(), any());
            verify(insuranceDocumentMapper, never()).updateSubmitDt4(any(), any());
        }

        @Test
        @DisplayName("1,2차 완료, 3차 null일 때 3차 업데이트")
        void test_3차_업데이트() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(LocalDate.of(2024, 1, 1))
                    .submitChecked1("Y")
                    .submitDt2(LocalDate.of(2024, 6, 1))
                    .submitChecked2("Y")
                    .submitDt3(null)
                    .build();

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);

            // When
            service.updateSuitableManagementOrder(insuranceId);

            // Then
            verify(insuranceDocumentMapper, never()).updateSubmitDt1(any(), any());
            verify(insuranceDocumentMapper, never()).updateSubmitDt2(any(), any());
            verify(insuranceDocumentMapper).updateSubmitDt3(eq(insuranceId), eq(LocalDate.now()));
            verify(insuranceDocumentMapper, never()).updateSubmitDt4(any(), any());
        }

        @Test
        @DisplayName("1,2,3차 완료, 4차 null일 때 4차 업데이트")
        void test_4차_업데이트() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(LocalDate.of(2024, 1, 1))
                    .submitChecked1("Y")
                    .submitDt2(LocalDate.of(2024, 6, 1))
                    .submitChecked2("Y")
                    .submitDt3(LocalDate.of(2024, 11, 1))
                    .submitChecked3("Y")
                    .submitDt4(null)
                    .build();

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);

            // When
            service.updateSuitableManagementOrder(insuranceId);

            // Then
            verify(insuranceDocumentMapper, never()).updateSubmitDt1(any(), any());
            verify(insuranceDocumentMapper, never()).updateSubmitDt2(any(), any());
            verify(insuranceDocumentMapper, never()).updateSubmitDt3(any(), any());
            verify(insuranceDocumentMapper).updateSubmitDt4(eq(insuranceId), eq(LocalDate.now()));
        }

        @Test
        @DisplayName("2차 미확인(N) 상태에서 2차 업데이트")
        void test_2차_미확인상태_업데이트() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(LocalDate.of(2024, 1, 1))
                    .submitChecked1("Y")
                    .submitDt2(LocalDate.of(2024, 6, 1))
                    .submitChecked2("N")  // 미확인
                    .build();

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);

            // When
            service.updateSuitableManagementOrder(insuranceId);

            // Then
            verify(insuranceDocumentMapper, never()).updateSubmitDt1(any(), any());
            verify(insuranceDocumentMapper).updateSubmitDt2(eq(insuranceId), eq(LocalDate.now()));
            verify(insuranceDocumentMapper, never()).updateSubmitDt3(any(), any());
            verify(insuranceDocumentMapper, never()).updateSubmitDt4(any(), any());
        }

        @Test
        @DisplayName("모든 차수 완료 시 업데이트 안함")
        void test_모든차수완료_업데이트안함() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(LocalDate.of(2024, 1, 1))
                    .submitChecked1("Y")
                    .submitDt2(LocalDate.of(2024, 6, 1))
                    .submitChecked2("Y")
                    .submitDt3(LocalDate.of(2024, 11, 1))
                    .submitChecked3("Y")
                    .submitDt4(LocalDate.of(2024, 12, 1))
                    .submitChecked4("Y")
                    .build();

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);

            // When
            service.updateSuitableManagementOrder(insuranceId);

            // Then
            verify(insuranceDocumentMapper, never()).updateSubmitDt1(any(), any());
            verify(insuranceDocumentMapper, never()).updateSubmitDt2(any(), any());
            verify(insuranceDocumentMapper, never()).updateSubmitDt3(any(), any());
            verify(insuranceDocumentMapper, never()).updateSubmitDt4(any(), any());
        }
    }

    @Nested
    @DisplayName("날짜 경계값 테스트")
    class DateBoundaryTest {

        @Test
        @DisplayName("정확히 1년 - 전송 가능")
        void test_정확히_1년() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(null)
                    .submitChecked1(null)
                    .build();

            LocalDate saleDate = LocalDate.now().minusYears(1); // 정확히 1년 전

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);
            when(insuranceDocumentMapper.getSaleDateByInsuranceId(1)).thenReturn(saleDate);

            // When & Then - 예외 발생하지 않음
            assertDoesNotThrow(() -> {
                service.validateDeviceFaxTransmission(insuranceId);
            });
        }

        @Test
        @DisplayName("1년에서 1일 부족 - 전송 불가")
        void test_1년_1일부족() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(null)
                    .submitChecked1(null)
                    .build();

            LocalDate saleDate = LocalDate.now().minusDays(364); // 1년 - 1일

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);
            when(insuranceDocumentMapper.getSaleDateByInsuranceId(1)).thenReturn(saleDate);

            // When & Then
            assertThrows(CommonException.class, () -> {
                service.validateDeviceFaxTransmission(insuranceId);
            });
        }

        @Test
        @DisplayName("1년에서 1일 초과 - 전송 가능")
        void test_1년_1일초과() {
            // Given
            Integer insuranceId = 1;
            InsuranceDocument doc = createDocument()
                    .submitDt1(null)
                    .submitChecked1(null)
                    .build();

            LocalDate saleDate = LocalDate.now().minusDays(366); // 1년 + 1일

            when(insuranceDocumentMapper.findById(1L)).thenReturn(doc);
            when(insuranceDocumentMapper.getSaleDateByInsuranceId(1)).thenReturn(saleDate);

            // When & Then - 예외 발생하지 않음
            assertDoesNotThrow(() -> {
                service.validateDeviceFaxTransmission(insuranceId);
            });
        }
    }

    /**
     * 테스트용 InsuranceDocument Builder
     */
    private InsuranceDocumentBuilder createDocument() {
        return new InsuranceDocumentBuilder();
    }

    private static class InsuranceDocumentBuilder {
        private InsuranceDocument doc = new InsuranceDocument();

        public InsuranceDocumentBuilder() {
            doc.setInsuranceDocumentId(1L);
            doc.setFranchiseId(1L);
            doc.setSaleId(100L);
            doc.setCustomerId(1000L);
        }

        public InsuranceDocumentBuilder submitDt1(LocalDate date) {
            doc.setSubmitDt1(date);
            return this;
        }

        public InsuranceDocumentBuilder submitChecked1(String checked) {
            doc.setSubmitChecked1(checked);
            return this;
        }

        public InsuranceDocumentBuilder submitDt2(LocalDate date) {
            doc.setSubmitDt2(date);
            return this;
        }

        public InsuranceDocumentBuilder submitChecked2(String checked) {
            doc.setSubmitChecked2(checked);
            return this;
        }

        public InsuranceDocumentBuilder submitDt3(LocalDate date) {
            doc.setSubmitDt3(date);
            return this;
        }

        public InsuranceDocumentBuilder submitChecked3(String checked) {
            doc.setSubmitChecked3(checked);
            return this;
        }

        public InsuranceDocumentBuilder submitDt4(LocalDate date) {
            doc.setSubmitDt4(date);
            return this;
        }

        public InsuranceDocumentBuilder submitChecked4(String checked) {
            doc.setSubmitChecked4(checked);
            return this;
        }

        public InsuranceDocument build() {
            return doc;
        }
    }
}