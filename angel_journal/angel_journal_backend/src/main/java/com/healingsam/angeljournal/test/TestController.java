package com.healingsam.angeljournal.test;

import com.healingsam.angeljournal.user.auth.dto.res.SignInRes;
import com.healingsam.angeljournal.user.auth.enums.Role;
import com.healingsam.angeljournal.user.auth.mapper.AuthMapper;
import com.healingsam.angeljournal.user.authentication.security.TokenProvider;
import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.common.utils.tenant.CustomRoutingDataSource;
import com.healingsam.angeljournal.user.domain.Member;
import com.healingsam.angeljournal.user.domain.bang1004.G5Member;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.medicine.service.MedicineService;
import com.healingsam.angeljournal.user.symptom.service.SymptomService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.apache.ibatis.annotations.Param;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/test")
@Tag(name = "테스트용 API")
public class TestController {

    private final TokenProvider tokenProvider;
    private final AuthMapper authMapper;
    private final SymptomService symptomService;
    private final MedicineService medicineService;


//    @Operation(description = "테스트용 토큰 발급")
//    @GetMapping("/token")
//    public ResponseEntity<ApiResponse<Token>> getTokens() {
//
//        CustomRoutingDataSource.setTenant();
//        G5Member member = authMapper.selectByLoginId("admin")
//            .orElseThrow(() -> new CommonException(
//                ExceptionCode.MEMBER_NOT_FOUND_ID));
//        CustomRoutingDataSource.clear();
//
//        Member ilgMember = authMapper.selectIlgMember(1).get();
//        SignInRes signInRes = authMapper.login(member.getMbNo()).get();
//
//        String accessToken = tokenProvider.generateToken(ilgMember, member, signInRes
//        );
//        String refreshToken = tokenProvider.generateToken(ilgMember, member, signInRes
//        );
//
//        return DefaultRes.build(
//            Token.builder().accessToken(accessToken).refreshToken(refreshToken).build());
//    }

//    @GetMapping("/base")
//    public void g(@RequestParam int oid) {
//
//        symptomService.saveBaseSymptom(oid);
//        medicineService.saveBaseMedicine(oid, 1000);
//    }

    @Data
    @Builder
    static class Token {

        private String accessToken;
        private String refreshToken;
    }
}
