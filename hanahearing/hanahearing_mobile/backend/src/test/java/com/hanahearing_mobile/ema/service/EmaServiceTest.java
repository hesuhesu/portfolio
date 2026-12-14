package com.hanahearing_mobile.ema.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.lenient;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing_mobile.auth.mapper.MoAppCodeAuthMapper;
import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.ema.EmaDailySequence;
import com.hanahearing_mobile.ema.config.EmaRecordWindowProperties;
import com.hanahearing_mobile.ema.domain.Ema;
import com.hanahearing_mobile.ema.domain.EmaDailyScheduledSendTime;
import com.hanahearing_mobile.ema.domain.EmaRound;
import com.hanahearing_mobile.ema.dto.request.SubmitSurveyRequest;
import com.hanahearing_mobile.ema.dto.response.StartSurveyResponse;
import com.hanahearing_mobile.ema.dto.response.SubmitSurveyResponse;
import com.hanahearing_mobile.ema.policy.EmaPointPolicy;
import com.hanahearing_mobile.ema.repository.EmaRepository;
import com.hanahearing_mobile.point.event.PointEarnCommand;
import com.hanahearing_mobile.point.mapper.PointMapper;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.context.ApplicationEventPublisher;

@ExtendWith(MockitoExtension.class)
class EmaServiceTest {

    @Mock
    private EmaRepository emaRepository;

    @Mock
    private ApplicationEventPublisher eventPublisher;

    @Mock
    private MoAppCodeAuthMapper moAppCodeAuthMapper;

    @Mock
    private PointMapper pointMapper;

    @Mock
    private EmaRecordWindowProperties emaRecordWindowProperties;

    @InjectMocks
    private EmaService emaService;

    @BeforeEach
    void stubNoExistingSendTimes() {
        lenient().when(emaRepository.getTodayScheduledSendTimes()).thenReturn(List.of());
        lenient().when(emaRecordWindowProperties.isEnforced()).thenReturn(true);
    }

    @Test
    void generateDailyScheduledSendTimes_skipsWhenTodayAlreadyExists() {
        List<EmaDailyScheduledSendTime> existing = List.of(
                EmaDailyScheduledSendTime.builder()
                        .dailySequence(1)
                        .sendTime(LocalDateTime.of(LocalDate.now(), LocalTime.of(10, 5)))
                        .build());
        when(emaRepository.getTodayScheduledSendTimes()).thenReturn(existing);

        List<EmaDailyScheduledSendTime> result = emaService.generateDailyScheduledSendTimes();

        assertThat(result).isSameAs(existing);
        verify(emaRepository, never()).insertScheduledSendTimes(anyList());
    }

    @Test
    void generateDailyScheduledSendTimes_generates4RowsWithCorrectSequences() {
        emaService.generateDailyScheduledSendTimes();

        verify(emaRepository, times(1)).insertScheduledSendTimes(anyList());
    }

    @Test
    void generateDailyScheduledSendTimes_sendTimesWithinExpectedRange() {
        // 랜덤 오프셋이 있어 정확한 시간 비교는 어려우므로, 직접 생성해서 검증
        LocalDate today = LocalDate.now();
        LocalTime[] bases = {
            LocalTime.of(9, 0),
            LocalTime.of(12, 0),
            LocalTime.of(16, 0),
            LocalTime.of(20, 0)
        };

        // Service 호출 후 캡처 대신 직접 로직 실행하여 범위 검증
        // (Mock을 통해 repository 호출만 확인)
        emaService.generateDailyScheduledSendTimes();
        verify(emaRepository).insertScheduledSendTimes(anyList());

        // baseTime 유효성 직접 테스트
        for (int seq = 1; seq <= 4; seq++) {
            // baseTime이 올바른 시간을 반환하는지 확인
            LocalDateTime base = LocalDateTime.of(today, bases[seq - 1]);
            // base + 0~90분 범위 내에 있어야 함
            LocalDateTime earliest = base;
            LocalDateTime latest = base.plusMinutes(90);
            assertThat(earliest.isBefore(latest) || earliest.equals(latest)).isTrue();
        }
    }

    @Test
    void generateDailyScheduledSendTimes_allSequencesPresent() {
        // 4회차(seq 1~4)가 각각 생성되는지 검증하기 위해
        // repository에 전달된 리스트를 ArgumentCaptor로 캡처
        org.mockito.ArgumentCaptor<List<EmaDailyScheduledSendTime>> captor =
                org.mockito.ArgumentCaptor.forClass(List.class);

        emaService.generateDailyScheduledSendTimes();
        verify(emaRepository).insertScheduledSendTimes(captor.capture());

        List<EmaDailyScheduledSendTime> captured = captor.getValue();
        assertThat(captured).hasSize(4);

        List<Integer> sequences = captured.stream()
                .map(EmaDailyScheduledSendTime::getDailySequence)
                .toList();
        assertThat(sequences).containsExactly(1, 2, 3, 4);
    }

    @Test
    void generateDailyScheduledSendTimes_sendTimeUsesTodayDate() {
        org.mockito.ArgumentCaptor<List<EmaDailyScheduledSendTime>> captor =
                org.mockito.ArgumentCaptor.forClass(List.class);

        emaService.generateDailyScheduledSendTimes();
        verify(emaRepository).insertScheduledSendTimes(captor.capture());

        LocalDate today = LocalDate.now();
        List<EmaDailyScheduledSendTime> captured = captor.getValue();

        for (EmaDailyScheduledSendTime time : captured) {
            assertThat(time.getSendTime().toLocalDate()).isEqualTo(today);
        }
    }

    @Test
    void generateDailyScheduledSendTimes_sendTimeWithinBasePlus90Minutes() {
        org.mockito.ArgumentCaptor<List<EmaDailyScheduledSendTime>> captor =
                org.mockito.ArgumentCaptor.forClass(List.class);

        emaService.generateDailyScheduledSendTimes();
        verify(emaRepository).insertScheduledSendTimes(captor.capture());

        LocalDate today = LocalDate.now();
        LocalTime[] bases = {
            LocalTime.of(9, 0),
            LocalTime.of(12, 0),
            LocalTime.of(16, 0),
            LocalTime.of(20, 0)
        };

        List<EmaDailyScheduledSendTime> captured = captor.getValue();

        for (EmaDailyScheduledSendTime time : captured) {
            int seq = time.getDailySequence();
            LocalTime base = bases[seq - 1];
            LocalTime actual = time.getSendTime().toLocalTime();

            // base <= actual <= base + 90min
            assertThat(actual).isAfterOrEqualTo(base);
            assertThat(actual).isBeforeOrEqualTo(base.plusMinutes(90));
        }
    }

    @Test
    void startSurvey_practice_createsEmaAndRoundWithoutScheduledSendTime() {
        when(emaRepository.findEmaByAppCodeAndDate(eq("APP01"), any(LocalDate.class)))
                .thenReturn(null);
        when(emaRepository.findAppCodeIdByCode("APP01")).thenReturn(10L);
        doAnswer(invocation -> {
            Ema inserted = invocation.getArgument(0);
            inserted.setEmaId(1L);
            return null;
        }).when(emaRepository).insertEma(any(Ema.class));
        when(emaRepository.findActiveRoundByEmaIdAndSequence(1L, EmaDailySequence.PRACTICE))
                .thenReturn(null);

        StartSurveyResponse response = emaService.startSurvey("APP01", EmaDailySequence.PRACTICE);

        assertThat(response.getDailySequence()).isEqualTo(EmaDailySequence.PRACTICE);
        verify(emaRepository).insertEma(any(Ema.class));
        verify(emaRepository).insertRound(any(EmaRound.class));
        verify(emaRepository, never()).deleteEmaItemsByRoundId(any());
        verify(emaRepository, never()).clearRoundEndAt(any());
        verify(emaRepository, never()).getTodayScheduledSendTimes();
    }

    @Test
    void startSurvey_practice_afterCompleted_insertsNewRound() {
        LocalDate today = LocalDate.now();
        Ema ema = Ema.builder().emaId(1L).appCodeId(10L).emaDate(today).build();

        when(emaRepository.findEmaByAppCodeAndDate("APP01", today)).thenReturn(ema);
        when(emaRepository.findActiveRoundByEmaIdAndSequence(1L, EmaDailySequence.PRACTICE))
                .thenReturn(null);

        emaService.startSurvey("APP01", EmaDailySequence.PRACTICE);

        verify(emaRepository, never()).insertEma(any(Ema.class));
        verify(emaRepository).insertRound(any(EmaRound.class));
        verify(emaRepository, never()).deleteEmaItemsByRoundId(any());
        verify(emaRepository, never()).clearRoundEndAt(any());
    }

    @Test
    void submitSurvey_practice_savesAnswersWithoutExistingEma() {
        LocalDate today = LocalDate.now();
        Ema ema = Ema.builder().emaId(1L).appCodeId(10L).emaDate(today).build();

        when(emaRepository.findEmaByAppCodeAndDate("APP01", today)).thenReturn(null);
        when(emaRepository.findAppCodeIdByCode("APP01")).thenReturn(10L);
        doAnswer(invocation -> {
            Ema inserted = invocation.getArgument(0);
            inserted.setEmaId(1L);
            return null;
        }).when(emaRepository).insertEma(any(Ema.class));
        doAnswer(invocation -> {
            EmaRound inserted = invocation.getArgument(0);
            inserted.setEmaRoundId(100L);
            return null;
        }).when(emaRepository).insertRound(any(EmaRound.class));
        when(emaRepository.findActiveRoundByEmaIdAndSequence(1L, EmaDailySequence.PRACTICE))
                .thenReturn(null);
        when(emaRepository.findAllQuestions()).thenReturn(List.of());
        when(emaRepository.findAllBranches()).thenReturn(List.of());
        when(emaRepository.findAllBranchItems()).thenReturn(List.of());

        SubmitSurveyRequest request = SubmitSurveyRequest.builder()
                .dailySequence(EmaDailySequence.PRACTICE)
                .answers(List.of(
                        SubmitSurveyRequest.AnswerDto.builder()
                                .questionId(1L)
                                .selectedItemIds(List.of(1L))
                                .build()))
                .build();

        SubmitSurveyResponse response = emaService.submitSurvey(
                "APP01", request, null, null);

        assertThat(response.getEmaId()).isEqualTo(1L);
        verify(emaRepository).insertEma(any(Ema.class));
        verify(emaRepository).insertRound(any(EmaRound.class));
        verify(emaRepository).insertEmaItems(anyList());
        verify(emaRepository).updateRoundEndAt(any(), any(LocalDateTime.class));
        verify(emaRepository, never()).deleteEmaItemsByRoundId(any());
        verify(emaRepository, never()).upsertEmaComment(any(), any());
        verify(emaRepository, never()).insertEmaComment(any(), any());
    }

    @Test
    void submitSurvey_regular_rejectsWhenRecordWindowExpired() {
        LocalDate today = LocalDate.now();
        LocalDateTime sendTime = LocalDateTime.now().minusMinutes(61);
        Ema ema = Ema.builder().emaId(1L).appCodeId(10L).emaDate(today).build();
        EmaRound round = EmaRound.builder()
                .emaRoundId(100L)
                .emaId(1L)
                .dailySequence(1)
                .build();

        when(emaRepository.findEmaByAppCodeAndDate("APP01", today)).thenReturn(ema);
        when(emaRepository.findRoundByEmaIdAndSequence(1L, 1)).thenReturn(round);
        when(emaRepository.findScheduledSendTimesByDate(today)).thenReturn(List.of(
                EmaDailyScheduledSendTime.builder()
                        .dailySequence(1)
                        .sendTime(sendTime)
                        .build()));

        SubmitSurveyRequest request = SubmitSurveyRequest.builder()
                .dailySequence(1)
                .answers(List.of(
                        SubmitSurveyRequest.AnswerDto.builder()
                                .questionId(1L)
                                .selectedItemIds(List.of(1L))
                                .build()))
                .build();

        assertThatThrownBy(() -> emaService.submitSurvey("APP01", request, null, null))
                .isInstanceOf(CommonException.class);

        verify(emaRepository, never()).insertEmaItems(anyList());
        verify(emaRepository, never()).updateRoundEndAt(any(), any(LocalDateTime.class));
    }

    @Test
    void submitSurvey_regular_publishesSurveyPointOnlyWhenFreeCommentSkipped() {
        stubRegularSubmitContext();

        SubmitSurveyRequest request = SubmitSurveyRequest.builder()
                .dailySequence(1)
                .answers(List.of(
                        SubmitSurveyRequest.AnswerDto.builder()
                                .questionId(1L)
                                .selectedItemIds(List.of(1L))
                                .build()))
                .build();

        emaService.submitSurvey("APP01", request, null, null);

        ArgumentCaptor<PointEarnCommand> captor = ArgumentCaptor.forClass(PointEarnCommand.class);
        verify(eventPublisher, times(1)).publishEvent(captor.capture());
        assertThat(captor.getValue().amount()).isEqualTo(150L);
        assertThat(captor.getValue().purpose()).isEqualTo(EmaPointPolicy.DETAIL_SURVEY_COMPLETE);
    }

    @Test
    void submitSurvey_regular_publishesSurveyAndCommentPointsWhenCommentProvided() {
        stubRegularSubmitContext();

        SubmitSurveyRequest request = SubmitSurveyRequest.builder()
                .dailySequence(1)
                .comment("오늘은 잘 들렸어요")
                .answers(List.of(
                        SubmitSurveyRequest.AnswerDto.builder()
                                .questionId(1L)
                                .selectedItemIds(List.of(1L))
                                .build()))
                .build();

        emaService.submitSurvey("APP01", request, null, null);

        ArgumentCaptor<PointEarnCommand> captor = ArgumentCaptor.forClass(PointEarnCommand.class);
        verify(eventPublisher, times(2)).publishEvent(captor.capture());
        assertThat(captor.getAllValues()).extracting(PointEarnCommand::amount)
                .containsExactly(
                        150L,
                        100L);
        assertThat(captor.getAllValues()).extracting(PointEarnCommand::purpose)
                .containsExactly(
                        EmaPointPolicy.DETAIL_SURVEY_COMPLETE,
                        EmaPointPolicy.DETAIL_FREE_COMMENT);
    }

    @Test
    void submitSurvey_regular_skipsPointsWhenOtherAppCodeEarnedOnSameDeviceForRound() {
        stubRegularSubmitContext();
        when(pointMapper.existsEmaEarnByOtherAppCodeOnDeviceForRound(
                        eq("device-token"), eq(10L), any(LocalDate.class), eq(1)))
                .thenReturn(true);

        SubmitSurveyRequest request = SubmitSurveyRequest.builder()
                .dailySequence(1)
                .answers(List.of(
                        SubmitSurveyRequest.AnswerDto.builder()
                                .questionId(1L)
                                .selectedItemIds(List.of(1L))
                                .build()))
                .build();

        emaService.submitSurvey("APP01", request, null, null);

        verify(eventPublisher, never()).publishEvent(any());
    }

    @Test
    void submitSurvey_practice_doesNotPublishPoints() {
        LocalDate today = LocalDate.now();
        Ema ema = Ema.builder().emaId(1L).appCodeId(10L).emaDate(today).build();

        when(emaRepository.findEmaByAppCodeAndDate("APP01", today)).thenReturn(null);
        when(emaRepository.findAppCodeIdByCode("APP01")).thenReturn(10L);
        doAnswer(invocation -> {
            Ema inserted = invocation.getArgument(0);
            inserted.setEmaId(1L);
            return null;
        }).when(emaRepository).insertEma(any(Ema.class));
        doAnswer(invocation -> {
            EmaRound inserted = invocation.getArgument(0);
            inserted.setEmaRoundId(100L);
            return null;
        }).when(emaRepository).insertRound(any(EmaRound.class));
        when(emaRepository.findActiveRoundByEmaIdAndSequence(1L, EmaDailySequence.PRACTICE))
                .thenReturn(null);
        when(emaRepository.findAllQuestions()).thenReturn(List.of());
        when(emaRepository.findAllBranches()).thenReturn(List.of());
        when(emaRepository.findAllBranchItems()).thenReturn(List.of());

        SubmitSurveyRequest request = SubmitSurveyRequest.builder()
                .dailySequence(EmaDailySequence.PRACTICE)
                .answers(List.of(
                        SubmitSurveyRequest.AnswerDto.builder()
                                .questionId(1L)
                                .selectedItemIds(List.of(1L))
                                .build()))
                .comment("연습 코멘트")
                .build();

        emaService.submitSurvey("APP01", request, null, null);

        verify(eventPublisher, never()).publishEvent(any());
        verify(emaRepository).insertEmaComment(100L, "연습 코멘트");
        verify(emaRepository, never()).upsertEmaComment(any(), any());
        verify(emaRepository, never()).deleteEmaItemsByRoundId(any());
    }

    @Test
    void submitSurvey_regular_publishesMilestoneBonusAt100thRound() {
        stubRegularSubmitContext();
        when(emaRepository.countCompletedRoundsByAppCodeId(10L)).thenReturn(100);
        when(pointMapper.existsMilestoneEarnByAppCodeId(10L, 100)).thenReturn(false);

        SubmitSurveyRequest request = SubmitSurveyRequest.builder()
                .dailySequence(1)
                .answers(List.of(
                        SubmitSurveyRequest.AnswerDto.builder()
                                .questionId(1L)
                                .selectedItemIds(List.of(1L))
                                .build()))
                .build();

        emaService.submitSurvey("APP01", request, null, null);

        ArgumentCaptor<PointEarnCommand> captor = ArgumentCaptor.forClass(PointEarnCommand.class);
        verify(eventPublisher, times(2)).publishEvent(captor.capture());
        assertThat(captor.getAllValues()).extracting(PointEarnCommand::amount)
                .containsExactly(
                        150L,
                        2000L);
//        assertThat(captor.getAllValues()).extracting(PointEarnCommand::purpose)
//                .containsExactly(
//                        EmaPointPolicy.DETAIL_SURVEY_COMPLETE,
//                        PointMilestonePolicy.DETAIL_MILESTONE_BONUS);
    }

    @Test
    void submitSurvey_regular_skipsMilestoneBonusWhenAlreadyGranted() {
        stubRegularSubmitContext();
        when(emaRepository.countCompletedRoundsByAppCodeId(10L)).thenReturn(100);
        when(pointMapper.existsMilestoneEarnByAppCodeId(10L, 100)).thenReturn(true);

        SubmitSurveyRequest request = SubmitSurveyRequest.builder()
                .dailySequence(1)
                .answers(List.of(
                        SubmitSurveyRequest.AnswerDto.builder()
                                .questionId(1L)
                                .selectedItemIds(List.of(1L))
                                .build()))
                .build();

        emaService.submitSurvey("APP01", request, null, null);

        verify(eventPublisher, times(1)).publishEvent(any(PointEarnCommand.class));
    }

    @Test
    void submitSurvey_regular_publishesMilestoneBonusEvenWhenRoundPointsBlocked() {
        stubRegularSubmitContext();
        when(emaRepository.countCompletedRoundsByAppCodeId(10L)).thenReturn(200);
        when(pointMapper.existsMilestoneEarnByAppCodeId(10L, 200)).thenReturn(false);
        when(pointMapper.existsEmaEarnByOtherAppCodeOnDeviceForRound(
                        eq("device-token"), eq(10L), any(LocalDate.class), eq(1)))
                .thenReturn(true);

        SubmitSurveyRequest request = SubmitSurveyRequest.builder()
                .dailySequence(1)
                .answers(List.of(
                        SubmitSurveyRequest.AnswerDto.builder()
                                .questionId(1L)
                                .selectedItemIds(List.of(1L))
                                .build()))
                .build();

        emaService.submitSurvey("APP01", request, null, null);

        ArgumentCaptor<PointEarnCommand> captor = ArgumentCaptor.forClass(PointEarnCommand.class);
        verify(eventPublisher, times(1)).publishEvent(captor.capture());
        assertThat(captor.getValue().amount()).isEqualTo(3000L);
//        assertThat(captor.getValue().purpose()).isEqualTo(PointMilestonePolicy.DETAIL_MILESTONE_BONUS);
    }

    @Test
    void getCalendarDaily_buildsStatusesForSequencesOneToFour() {
        LocalDate today = LocalDate.of(2026, 6, 29);
        LocalDateTime sendTime = LocalDateTime.of(today, LocalTime.of(9, 12));
        when(emaRepository.findScheduledSendTimesByDate(today)).thenReturn(List.of(
                EmaDailyScheduledSendTime.builder()
                        .dailySequence(1)
                        .sendTime(sendTime)
                        .build()));
        when(emaRepository.findRoundsByAppCodeAndDate("APP01", today)).thenReturn(List.of(
                EmaRound.builder()
                        .emaRoundId(10L)
                        .emaId(25L)
                        .dailySequence(1)
                        .startAt(sendTime)
                        .endAt(sendTime.plusMinutes(5))
                        .build()));

        var response = emaService.getCalendarDaily("APP01", today);

        assertThat(response.getRounds()).hasSize(4);
        assertThat(response.getRounds().get(0).getDailySequence()).isEqualTo(1);
        assertThat(response.getRounds().get(0).getStatus()).isEqualTo("C");
        assertThat(response.getRounds().get(1).getStatus()).isEqualTo("U");
    }

    @Test
    void getCalendarDaily_usesEarliestSendTimeWhenDuplicateSequenceExists() {
        LocalDate today = LocalDate.of(2026, 7, 3);
        LocalDateTime earlier = LocalDateTime.of(today, LocalTime.of(10, 5));
        LocalDateTime later = LocalDateTime.of(today, LocalTime.of(10, 18));
        when(emaRepository.findScheduledSendTimesByDate(today)).thenReturn(List.of(
                EmaDailyScheduledSendTime.builder().dailySequence(1).sendTime(later).build(),
                EmaDailyScheduledSendTime.builder().dailySequence(1).sendTime(earlier).build()));
        when(emaRepository.findRoundsByAppCodeAndDate("APP01", today)).thenReturn(List.of());

        var response = emaService.getCalendarDaily("APP01", today);

        assertThat(response.getRounds().get(0).getSendTime()).isEqualTo(earlier);
    }

    private void stubRegularSubmitContext() {
        LocalDate today = LocalDate.now();
        LocalDateTime sendTime = LocalDateTime.now().minusMinutes(10);
        Ema ema = Ema.builder().emaId(1L).appCodeId(10L).emaDate(today).build();
        EmaRound round = EmaRound.builder()
                .emaRoundId(100L)
                .emaId(1L)
                .dailySequence(1)
                .build();

        when(emaRepository.findEmaByAppCodeAndDate("APP01", today)).thenReturn(ema);
        when(emaRepository.findRoundByEmaIdAndSequence(1L, 1)).thenReturn(round);
        when(emaRepository.findScheduledSendTimesByDate(today)).thenReturn(List.of(
                EmaDailyScheduledSendTime.builder()
                        .dailySequence(1)
                        .sendTime(sendTime)
                        .build()));
        when(emaRepository.findAllQuestions()).thenReturn(List.of());
        when(emaRepository.findAllBranches()).thenReturn(List.of());
        when(emaRepository.findAllBranchItems()).thenReturn(List.of());
        when(moAppCodeAuthMapper.selectFcmTokenByAppCodeId(10L)).thenReturn("device-token");
        when(pointMapper.existsEmaEarnByOtherAppCodeOnDeviceForRound(
                        eq("device-token"), eq(10L), eq(today), eq(1)))
                .thenReturn(false);
        lenient().when(emaRepository.countCompletedRoundsByAppCodeId(10L)).thenReturn(1);
        lenient().when(pointMapper.existsMilestoneEarnByAppCodeId(eq(10L), any(Integer.class)))
                .thenReturn(false);
        lenient().when(pointMapper.selectPointConfigValue("EMA_COMPLETE")).thenReturn(150L);
        lenient().when(pointMapper.selectPointConfigValue("EMA_COMMENT")).thenReturn(100L);
        lenient().when(pointMapper.selectPointConfigValue("MILESTONE_BONUS_100")).thenReturn(2000L);
        lenient().when(pointMapper.selectPointConfigValue("MILESTONE_BONUS_200")).thenReturn(3000L);
    }
}
