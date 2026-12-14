package com.ctl.common.validation;

import static org.assertj.core.api.Assertions.assertThat;

import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import java.util.Set;
import java.util.stream.Collectors;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.junit.jupiter.params.provider.ValueSource;

@DisplayName("회원 필드 유효성 검사")
class MemberValidationTest {

    private static ValidatorFactory validatorFactory;
    private static Validator validator;

    @BeforeAll
    static void setUp() {
        validatorFactory = Validation.buildDefaultValidatorFactory();
        validator = validatorFactory.getValidator();
    }

    @AfterAll
    static void tearDown() {
        validatorFactory.close();
    }

    @Nested
    @DisplayName("아이디 (@MemberLoginId)")
    class LoginIdValidation {

        @ParameterizedTest
        @NullAndEmptySource
        @ValueSource(strings = {"   "})
        @DisplayName("빈 값은 @NotBlank에서 별도 검증")
        void allowsBlankForCustomValidator(String loginId) {
            assertThat(isValidLoginId(loginId)).isTrue();
        }

        @ParameterizedTest
        @ValueSource(strings = {"abcde", "hong12", "user01", "abcdefghijklmnopqrst"})
        @DisplayName("5~20자 영문 소문자 또는 영문/숫자 조합은 통과")
        void acceptsValidLoginId(String loginId) {
            assertThat(isValidLoginId(loginId)).isTrue();
        }

        @ParameterizedTest
        @ValueSource(strings = {"abcd", "12345", "ABCDE", "hong-12", "한글아이디", "abcdefghijklmnopqrstu"})
        @DisplayName("형식이 맞지 않으면 실패")
        void rejectsInvalidLoginId(String loginId) {
            assertThat(isValidLoginId(loginId)).isFalse();
        }

        private boolean isValidLoginId(String loginId) {
            return new MemberLoginIdValidator().isValid(loginId, null);
        }
    }

    @Nested
    @DisplayName("비밀번호 (@MemberPassword)")
    class PasswordValidation {

        @ParameterizedTest
        @NullAndEmptySource
        @ValueSource(strings = {"   "})
        @DisplayName("빈 값은 커스텀 validator에서 통과")
        void allowsBlank(String password) {
            assertThat(validate(password)).isTrue();
        }

        @ParameterizedTest
        @ValueSource(strings = {"Password1", "abcDEF12", "pass123!", "Aa123456"})
        @DisplayName("8~16자, 2가지 이상 조합이면 통과")
        void acceptsValidPassword(String password) {
            assertThat(validate(password)).isTrue();
        }

        @ParameterizedTest
        @ValueSource(strings = {"1234", "abcdefgh", "ABCDEFGH", "12345678", "Aa1", "Aa123456789012345"})
        @DisplayName("길이 또는 조합이 맞지 않으면 실패")
        void rejectsInvalidPassword(String password) {
            assertThat(validate(password)).isFalse();
        }

        private boolean validate(String password) {
            return new MemberPasswordValidator().isValid(password, null);
        }
    }

    @Nested
    @DisplayName("이름 (@MemberName)")
    class NameValidation {

        @ParameterizedTest
        @NullAndEmptySource
        @DisplayName("빈 값은 커스텀 validator에서 통과")
        void allowsBlank(String name) {
            assertThat(validate(name)).isTrue();
        }

        @ParameterizedTest
        @ValueSource(strings = {"홍길동", "Hong", "User123", "홍길동123"})
        @DisplayName("한글/영문/숫자만 허용")
        void acceptsValidName(String name) {
            assertThat(validate(name)).isTrue();
        }

        @ParameterizedTest
        @ValueSource(strings = {"홍 길동", "user@name", "이름!"})
        @DisplayName("공백/특수문자는 실패")
        void rejectsInvalidName(String name) {
            assertThat(validate(name)).isFalse();
        }

        @Test
        @DisplayName("150byte 초과 시 실패")
        void rejectsNameOver150Bytes() {
            String name = "가".repeat(151);
            assertThat(validate(name)).isFalse();
        }

        private boolean validate(String name) {
            return new MemberNameValidator().isValid(name, null);
        }
    }

    @Nested
    @DisplayName("이메일 (@MemberEmail)")
    class EmailValidation {

        @ParameterizedTest
        @NullAndEmptySource
        @DisplayName("빈 값은 커스텀 validator에서 통과")
        void allowsBlank(String email) {
            assertThat(validate(email)).isTrue();
        }

        @ParameterizedTest
        @ValueSource(strings = {"user@example.com", "hong@test.co.kr"})
        @DisplayName("계정@도메인 형식이면 통과")
        void acceptsValidEmail(String email) {
            assertThat(validate(email)).isTrue();
        }

        @ParameterizedTest
        @ValueSource(strings = {"invalid", "user@", "@domain.com", "user@domain"})
        @DisplayName("형식이 맞지 않으면 실패")
        void rejectsInvalidEmail(String email) {
            assertThat(validate(email)).isFalse();
        }

        @Test
        @DisplayName("128byte 초과 시 실패")
        void rejectsEmailOver128Bytes() {
            String email = "a".repeat(120) + "@test.com";
            assertThat(validate(email)).isFalse();
        }

        private boolean validate(String email) {
            return new MemberEmailValidator().isValid(email, null);
        }
    }

    @Nested
    @DisplayName("연락처 (@MemberPhone)")
    class PhoneValidation {

        @ParameterizedTest
        @NullAndEmptySource
        @DisplayName("빈 값은 커스텀 validator에서 통과")
        void allowsBlank(String phone) {
            assertThat(validate(phone)).isTrue();
        }

        @ParameterizedTest
        @ValueSource(strings = {"010-1234-5678", "011-1234-5678"})
        @DisplayName("OOO-OOOO-OOOO 형식이면 통과")
        void acceptsValidPhone(String phone) {
            assertThat(validate(phone)).isTrue();
        }

        @ParameterizedTest
        @ValueSource(strings = {"01012345678", "010-123-456", "02-1234-5678", "010-12345-678"})
        @DisplayName("형식이 맞지 않으면 실패")
        void rejectsInvalidPhone(String phone) {
            assertThat(validate(phone)).isFalse();
        }

        private boolean validate(String phone) {
            return new MemberPhoneValidator().isValid(phone, null);
        }
    }

    @Nested
    @DisplayName("DTO 검증 연동")
    class DtoValidation {

        @Test
        @DisplayName("MemberCreateReq 유효한 값이면 통과")
        void memberCreateReq_valid() {
            Set<ConstraintViolation<MemberCreateReqDto>> violations = validator.validate(validCreateReq());
            assertThat(violations).isEmpty();
        }

        @Test
        @DisplayName("MemberCreateReq 아이디 형식 오류")
        void memberCreateReq_invalidLoginId() {
            MemberCreateReqDto req = validCreateReq();
            req.setLoginId("AB");

            Set<ConstraintViolation<MemberCreateReqDto>> violations = validator.validate(req);

            assertThat(violations)
                    .extracting(ConstraintViolation::getPropertyPath)
                    .map(Object::toString)
                    .contains("loginId");
        }

        @Test
        @DisplayName("MemberCreateReq 이메일 형식 오류")
        void memberCreateReq_invalidEmail() {
            MemberCreateReqDto req = validCreateReq();
            req.setEmail("invalid-email");

            Set<ConstraintViolation<MemberCreateReqDto>> violations = validator.validate(req);

            assertThat(messages(violations)).anyMatch(message -> message.contains("이메일"));
        }

        @Test
        @DisplayName("MemberCreateReq 연락처 형식 오류")
        void memberCreateReq_invalidPhone() {
            MemberCreateReqDto req = validCreateReq();
            req.setPhone("01012345678");

            Set<ConstraintViolation<MemberCreateReqDto>> violations = validator.validate(req);

            assertThat(messages(violations)).anyMatch(message -> message.contains("연락처"));
        }

        @Test
        @DisplayName("PasswordDto 비밀번호 규칙 적용")
        void passwordDto_invalid() {
            PasswordDto dto = new PasswordDto();
            dto.setPassword("1234");

            Set<ConstraintViolation<PasswordDto>> violations = validator.validate(dto);

            assertThat(violations).isNotEmpty();
        }

        private MemberCreateReqDto validCreateReq() {
            MemberCreateReqDto req = new MemberCreateReqDto();
            req.setName("홍길동");
            req.setLoginId("hong12");
            req.setEmail("hong@example.com");
            req.setPhone("010-1234-5678");
            return req;
        }

        private Set<String> messages(Set<? extends ConstraintViolation<?>> violations) {
            return violations.stream()
                    .map(ConstraintViolation::getMessage)
                    .collect(Collectors.toSet());
        }
    }

    static class MemberCreateReqDto {

        @MemberName
        private String name;

        @MemberLoginId
        private String loginId;

        @MemberEmail
        private String email;

        @MemberPhone
        private String phone;

        public void setName(String name) {
            this.name = name;
        }

        public void setLoginId(String loginId) {
            this.loginId = loginId;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public void setPhone(String phone) {
            this.phone = phone;
        }
    }

    static class PasswordDto {

        @MemberPassword
        private String password;

        public void setPassword(String password) {
            this.password = password;
        }
    }
}
