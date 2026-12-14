package com.hanahearing.user.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import lombok.Data;

import java.util.List;

@Data
public class SignUpRequest {
    @Schema(description = "사용자 로그인 ID", example = "test12345_1")
    @NotEmpty(message = "로그인 ID가 필요합니다.")
    private String loginId;

    @Schema(description = "사용자명", example = "테스터")
    @NotEmpty(message = "이름을 입력해주세요")
    private String name;

    @Schema(description = "패스워드, 영문/숫자/특수문자 중에 2가지 이상 포함하여 8~16자리로 넣어야 성공", example = "abcd1234")
    @NotEmpty(message = "패스워드를 입력해주세요")
    private String password;

    @Schema(description = "휴대폰 번호", example = "010-1111-1111")
    private String mobilePhone;

    @Schema(description = "email", example = "test@naver.com")
    @NotEmpty(message = "이메일을 입력해주세요")
    private String email;

    @Schema(description = "사용자 타입 1 = HQ(본부), 2 = STORE(가맹점주) , 3 = EMPLOYEE(가맹점 직원)", example = "3")
    @NotEmpty(message = "사용자 타입이 필요합니다.")
    private String role; // 점주, 직원

    @Schema(description = "센터명")
    private List<Integer> franchiseList;

    @Schema(description = "약관 ID 목록 (deprecated, agreedTermsWithSignature 사용)")
    @Deprecated
    private List<Integer> agreedTermsList;

    @Schema(description = "약관 동의 목록 (서명 포함)")
    private List<SignupTermsAgreement> agreedTermsWithSignature;

    @Schema(description = "uuid Key")
    private String key;
}
