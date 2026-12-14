package com.ctl.company.dto.req;

import com.ctl.common.validation.CompanyBusinessNumber;
import com.ctl.common.validation.CompanyContactPhone;
import com.ctl.common.validation.MemberEmail;
import com.ctl.common.validation.MemberName;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CompanyUpdateReq {

    @NotNull(message = "업체 PK는 필수입니다.")
    @Schema(description = "업체 PK")
    private Long id;

    @NotBlank(message = "업체명은 필수입니다.")
    @Schema(description = "업체명", example = "㈜첼투피아")
    private String name;

    @NotBlank(message = "업체코드는 필수입니다.")
    @Pattern(regexp = "^[a-zA-Z0-9]{2,50}$", message = "업체코드는 영문·숫자 2~50자만 입력 가능합니다.")
    @Schema(description = "업체코드", example = "CTL001")
    private String code;

    @NotBlank(message = "사업자번호는 필수입니다.")
    @CompanyBusinessNumber
    @Schema(description = "사업자번호 (하이픈 없이 10자리)", example = "1234567890")
    private String businessNumber;

    @NotBlank(message = "담당자명은 필수입니다.")
    @MemberName
    @Schema(description = "담당자", example = "홍길동")
    private String manager;

    @NotBlank(message = "연락처는 필수입니다.")
    @CompanyContactPhone
    @Schema(description = "연락처 (하이픈 없이 10~11자리)", example = "01012345678")
    private String phone;

    @NotBlank(message = "이메일은 필수입니다.")
    @MemberEmail
    @Schema(description = "이메일", example = "manager@example.com")
    private String email;
}
