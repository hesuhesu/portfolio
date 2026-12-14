package com.healingsam.angeljournal.user.config;


import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import org.springdoc.core.models.GroupedOpenApi;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

@Configuration
@Profile({"local", "dev"})
@OpenAPIDefinition(
    info = @Info(
        title = "Angel Journal API",
        version = "1.0.0",
        description = "Angel Journal"
    ),
    security = @SecurityRequirement(name = "Authorization")
)
@SecurityScheme(
    name = "Authorization",
    type = SecuritySchemeType.HTTP,
    scheme = "bearer",
    bearerFormat = "JWT"
)
public class SwaggerConfig {

    @Bean
    public GroupedOpenApi mainApi() {
        // 빈 그룹 - 아무 컨트롤러도 스캔하지 않음
        return GroupedOpenApi.builder()
            .group("Swagger 메인")
            .pathsToMatch("/__dummy__") // 존재하지 않는 경로로 설정
            .build();
    }

    @Bean
    public GroupedOpenApi memberApi() {
        return GroupedOpenApi.builder()
            .group("유저 (Member)")
            .packagesToScan("com.healingsam.angeljournal.user.member")
            .build();
    }

    @Bean
    public GroupedOpenApi emailVerificationApi() {
        return GroupedOpenApi.builder()
            .group("이메일 인증 (EmailVerification)")
            .packagesToScan("com.healingsam.angeljournal.user.email.verification")
            .build();
    }

    @Bean
    public GroupedOpenApi testApi() {
        return GroupedOpenApi.builder()
            .group("테스트용")
            .packagesToScan("com.healingsam.angeljournal.user.test")
            .build();
    }

    @Bean
    public GroupedOpenApi bang1004Api() {
        return GroupedOpenApi.builder()
            .group("천사방")
            .packagesToScan("com.healingsam.angeljournal.user.bang1004")
            .build();
    }

    @Bean
    public GroupedOpenApi adminsettingsApi() {
        return GroupedOpenApi.builder()
            .group("배너(adminsettings)")
            .packagesToScan("com.healingsam.angeljournal.owner.adminsettings.banner")
            .build();
    }

    @Bean
    public GroupedOpenApi communityApi() {
        return GroupedOpenApi.builder()
            .group("커뮤니티")
            .packagesToScan("com.healingsam.angeljournal.user.community")
            .build();
    }

    @Bean
    public GroupedOpenApi medicalSurveyApi() {
        return GroupedOpenApi.builder()
            .group("문진표")
            .packagesToScan("com.healingsam.angeljournal.user.medical.survey")
            .build();
    }

    @Bean
    public GroupedOpenApi schoolApi() {
        return GroupedOpenApi.builder()
            .group("학교")
            .packagesToScan("com.healingsam.angeljournal.user.school")
            .build();
    }

    @Bean
    public GroupedOpenApi adminMedicalSurveyApi() {
        return GroupedOpenApi.builder()
            .group("문진표 질문관리")
            .packagesToScan("com.healingsam.angeljournal.user.admin.medical.survey")
            .build();
    }

    @Bean
    public GroupedOpenApi diaryApi() {
        return GroupedOpenApi.builder()
            .group("일지(diary)")
            .packagesToScan("com.healingsam.angeljournal.user.diary")
            .build();
    }

    @Bean
    public GroupedOpenApi commcodeApi() {
        return GroupedOpenApi.builder()
            .group("공통코드(commcode)")
            .packagesToScan("com.healingsam.angeljournal.user.commcode")
            .build();
    }

    @Bean
    public GroupedOpenApi symptomApi() {
        return GroupedOpenApi.builder()
            .group("증상(symptom)")
            .packagesToScan("com.healingsam.angeljournal.user.symptom")
            .build();
    }

    @Bean
    public GroupedOpenApi diaryLogApi() {
        return GroupedOpenApi.builder()
            .group("일지 기록(diary_log)")
            .packagesToScan("com.healingsam.angeljournal.user.diary.log")
            .build();
    }

    @Bean
    public GroupedOpenApi mainPageApi() {
        return GroupedOpenApi.builder()
            .group("메인 페이지")
            .packagesToScan("com.healingsam.angeljournal.user.main")
            .build();
    }

    @Bean
    public GroupedOpenApi authApi() {
        return GroupedOpenApi.builder()
            .group("인증(auth)")
            .packagesToScan("com.healingsam.angeljournal.user.auth")
            .build();
    }

    @Bean
    public GroupedOpenApi surveyApi() {
        return GroupedOpenApi.builder()
            .group("설문서식(survey)")
            .packagesToScan("com.healingsam.angeljournal.user.survey")
            .build();
    }

    @Bean
    public GroupedOpenApi symptomLogApi() {
        return GroupedOpenApi.builder()
            .group("증상 기록(symptom_log)")
            .packagesToScan("com.healingsam.angeljournal.user.symptom.log")
            .build();
    }

    @Bean
    public GroupedOpenApi treatmentLogApi() {
        return GroupedOpenApi.builder()
            .group("처치 기록(treatment_log)")
            .packagesToScan("com.healingsam.angeljournal.user.treatment.log")
            .build();
    }

    @Bean
    public GroupedOpenApi adminProgramManagementApi() {
        return GroupedOpenApi.builder()
            .group("프로그램 환경 설정(admin_program_management)")
            .packagesToScan("com.healingsam.angeljournal.user.admin.program.management")
            .build();
    }

    @Bean
    public GroupedOpenApi adminHealthManagementMethodApi() {
        return GroupedOpenApi.builder()
            .group("건광 관리 쪽지(admin_health_management_method)")
            .packagesToScan("com.healingsam.angeljournal.user.admin.health.management.method")
            .build();
    }

    @Bean
    public GroupedOpenApi fileApi() {
        return GroupedOpenApi.builder()
            .group("파일 관리(file)")
            .packagesToScan("com.healingsam.angeljournal.user.file")
            .build();
    }

    @Bean
    public GroupedOpenApi healthRoomPassApi() {
        return GroupedOpenApi.builder()
            .group("보건실 이용 확인증(health_room_pass)")
            .packagesToScan("com.healingsam.angeljournal.user.health.room.pass")
            .build();
    }

    @Bean
    public GroupedOpenApi healthManagementMethodApi() {
        return GroupedOpenApi.builder()
            .group("건강 관리 쪽지(health_management_method)")
            .packagesToScan("com.healingsam.angeljournal.user.health.management.method")
            .build();
    }

    @Bean
    public GroupedOpenApi medicineApi() {
        return GroupedOpenApi.builder()
            .group("의약품(medicine)")
            .packagesToScan("com.healingsam.angeljournal.user.medicine")
            .build();
    }

    @Bean
    public GroupedOpenApi studentApi() {
        return GroupedOpenApi.builder()
            .group("학생(student)")
            .packagesToScan("com.healingsam.angeljournal.user.student")
            .build();
    }

    @Bean
    public GroupedOpenApi workerApi() {
        return GroupedOpenApi.builder()
            .group("교직원(worker)")
            .packagesToScan("com.healingsam.angeljournal.user.worker")
            .build();
    }

    @Bean
    public GroupedOpenApi myTreatmentApi() {
        return GroupedOpenApi.builder()
            .group("맞춤처방")
            .packagesToScan("com.healingsam.angeljournal.user.mytreatment")
            .build();
    }

    @Bean
    public GroupedOpenApi externalPersonApi() {
        return GroupedOpenApi.builder()
            .group("외부학생 기타외부인")
            .packagesToScan("com.healingsam.angeljournal.user.external.person")
            .build();
    }

    @Bean
    public GroupedOpenApi adminMemberApi() {
        return GroupedOpenApi.builder()
            .group("사용자 관리")
            .packagesToScan("com.healingsam.angeljournal.user.admin.member")
            .build();
    }

    @Bean
    public GroupedOpenApi usageStatusApi() {
        return GroupedOpenApi.builder()
            .group("이용현황")
            .packagesToScan("com.healingsam.angeljournal.user.usage.status")
            .build();
    }

    @Bean
    public GroupedOpenApi statisticsAllApi() {
        return GroupedOpenApi.builder()
            .group("통계(statistics-all)")
            .packagesToScan("com.healingsam.angeljournal.user.statistics.all")
            .build();
    }

    @Bean
    public GroupedOpenApi statisticsCategoryApi() {
        return GroupedOpenApi.builder()
            .group("통계-카테고리(statistics-category)")
            .packagesToScan("com.healingsam.angeljournal.user.statistics.category")
            .build();
    }

    @Bean
    public GroupedOpenApi statisticsEventApi() {
        return GroupedOpenApi.builder()
            .group("통계-이벤트(statistics-event)")
            .packagesToScan("com.healingsam.angeljournal.user.statistics.event")
            .build();
    }

    @Bean
    public GroupedOpenApi statisticsGradeApi() {
        return GroupedOpenApi.builder()
            .group("통계-학년반(statistics-grade)")
            .packagesToScan("com.healingsam.angeljournal.user.statistics.grade")
            .build();
    }

    @Bean
    public GroupedOpenApi statisticsHospitalApi() {
        return GroupedOpenApi.builder()
            .group("통계-병원이송(statistics-hospital)")
            .packagesToScan("com.healingsam.angeljournal.user.statistics.hospital")
            .build();
    }

    @Bean
    public GroupedOpenApi statisticsWaitApi() {
        return GroupedOpenApi.builder()
            .group("통계-대기현황(statistics-wait)")
            .packagesToScan("com.healingsam.angeljournal.user.statistics.wait")
            .build();
    }

    @Bean
    public GroupedOpenApi adminFrequencyApi() {
        return GroupedOpenApi.builder()
            .group("관리자-빈도통계(admin-frequency)")
            .packagesToScan("com.healingsam.angeljournal.owner.adminsettings.frequency")
            .build();
    }

    @Bean
    public GroupedOpenApi adminMedicineApi() {
        return GroupedOpenApi.builder()
            .group("관리자-약물(admin-medicine)")
            .packagesToScan("com.healingsam.angeljournal.owner.adminsettings.medicine")
            .build();
    }

    @Bean
    public GroupedOpenApi adminRoomApi() {
        return GroupedOpenApi.builder()
            .group("관리자-보건실(admin-room)")
            .packagesToScan("com.healingsam.angeljournal.owner.adminsettings.room")
            .build();
    }

    @Bean
    public GroupedOpenApi adminSymptomApi() {
        return GroupedOpenApi.builder()
            .group("관리자-증상(admin-symptom)")
            .packagesToScan("com.healingsam.angeljournal.owner.adminsettings.symptom")
            .build();
    }

    @Bean
    public GroupedOpenApi adminTreatmentApi() {
        return GroupedOpenApi.builder()
            .group("관리자-처치(admin-treatment)")
            .packagesToScan("com.healingsam.angeljournal.owner.adminsettings.treatment")
            .build();
    }

    @Bean
    public GroupedOpenApi adminUserManagementApi() {
        return GroupedOpenApi.builder()
            .group("관리자-사용자(admin-user)")
            .packagesToScan("com.healingsam.angeljournal.owner.adminsettings.user")
            .build();
    }

    @Bean
    public GroupedOpenApi adminUserAggregateApi() {
        return GroupedOpenApi.builder()
            .group("관리자-사용자집계(admin-useraggregate)")
            .packagesToScan("com.healingsam.angeljournal.owner.adminsettings.useraggregate")
            .build();
    }

    @Bean
    public GroupedOpenApi ownerCommunityApi() {
        return GroupedOpenApi.builder()
            .group("관리자-커뮤니티(owner-community)")
            .packagesToScan("com.healingsam.angeljournal.owner.community")
            .build();
    }

    @Bean
    public GroupedOpenApi adminSurveyApi() {
        return GroupedOpenApi.builder()
            .group("설문서식(survey) 관리")
            .packagesToScan("com.healingsam.angeljournal.user.admin.survey")
            .build();
    }

    @Bean
    public GroupedOpenApi ownerMedicineRequestManagementApi() {
        return GroupedOpenApi.builder()
            .group("관리자-의약품 등록 요청 관리")
            .packagesToScan("com.healingsam.angeljournal.owner.adminsettings.medicine.request")
            .build();
    }

    @Bean
    public GroupedOpenApi school() {
        return GroupedOpenApi.builder()
                .group("학교 관리")
                .packagesToScan("com.healingsam.angeljournal.owner.adminsettings.school")
                .build();
    }

    @Bean
    public GroupedOpenApi ownerSse() {
        return GroupedOpenApi.builder()
                .group("0 관리자 - SSE")
                .packagesToScan("com.healingsam.angeljournal.owner.sse")
                .build();
    }

}
