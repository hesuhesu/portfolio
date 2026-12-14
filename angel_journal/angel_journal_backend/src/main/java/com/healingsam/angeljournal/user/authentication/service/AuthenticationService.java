//package com.healingsam.angeljournal.authentication.service;
//
//
//import com.healingsam.angeljournal.authentication.dto.LoginRequest;
//import com.healingsam.angeljournal.authentication.dto.LoginResultRes;
//import com.healingsam.angeljournal.authentication.security.TokenProvider;
//import com.healingsam.angeljournal.domain.Member;
//import com.healingsam.angeljournal.exception.CommonException;
//import com.healingsam.angeljournal.exception.TokenException;
//import com.healingsam.angeljournal.exception.enums.ExceptionCode;
//import com.healingsam.angeljournal.member.mapper.MemberMapper;
//import jakarta.servlet.http.Cookie;
//import jakarta.servlet.http.HttpServletRequest;
//import java.util.ArrayList;
//import java.util.List;
//import java.util.Map;
//import java.util.Optional;
//import lombok.RequiredArgsConstructor;
//import lombok.extern.slf4j.Slf4j;
//import org.springframework.security.crypto.password.PasswordEncoder;
//import org.springframework.stereotype.Service;
//
//@Service
//@Slf4j
//@RequiredArgsConstructor
//public class AuthenticationService {
//
//	private final MemberMapper memberMapper;
//	private final PasswordEncoder passwordEncoder;
//	private final TokenProvider tokenProvider;
//
//	public LoginResultRes login(LoginRequest req) {
//		/// ID 존재여부 검증
//		Member member = memberMapper.selectByMemberId(req.getLoginId());
//		if (member == null) {
//			throw new CommonException(ExceptionCode.MEMBER_NOT_FOUND_ID);
//		}
//
//		Member user = Optional.ofNullable(userMapper.getUserInfo(userId))
//				.orElseThrow(InvalidIDException::new);
//		if (!passwordEncoder.matches(req.getPassword(), user.getPassword())) {
//			throw new InvalidPWException();
//		}
//
//		validateLoginUserStatus(user); /// login 권한 검증
//
//		user = userMapper.findById(user.getUserId());
//
//		List<GetFranchisePrintAuthorityRes> getFranchisePrintAuthorityResList = new ArrayList<>();
//
//		user.getFranchiseIds().forEach(franchiseId -> {
//			GetFranchisePrintAuthorityRes getFranchisePrintAuthorityRes
//					= franchisePrintAuthorityService.getFranchisePrintAuthority(
//					Long.valueOf(franchiseId));
//
//			getFranchisePrintAuthorityResList.add(getFranchisePrintAuthorityRes);
//		});
//
//		String accessToken = tokenProvider.generateToken(user, 60 * 30 * 999999999,
//				getFranchisePrintAuthorityResList);
////        String accessToken = tokenProvider.generateToken(user, 30); 테스트용
//		String refreshToken = tokenProvider.generateToken(user, 24 * 60 * 60,
//				getFranchisePrintAuthorityResList); // 1일
//
//		return new LoginResultRes(accessToken, refreshToken);
//	}
//
//	public LoginResultRes testToken(String testAlias) {
//		Integer userId = userMapper.readUserByLoginId(testAlias);
//		if (userId == 0) {
//			throw new InvalidIDException();
//		}
//
//		User user = userMapper.getUserInfo(userId);
//		user = userMapper.findById(user.getUserId());
//
//		List<GetFranchisePrintAuthorityRes> getFranchisePrintAuthorityResList = new ArrayList<>();
//
//		user.getFranchiseIds().forEach(franchiseId -> {
//			GetFranchisePrintAuthorityRes getFranchisePrintAuthorityRes
//					= franchisePrintAuthorityService.getFranchisePrintAuthority(
//					Long.valueOf(franchiseId));
//
//			getFranchisePrintAuthorityResList.add(getFranchisePrintAuthorityRes);
//		});
//
//		String accessToken = tokenProvider.generateToken(user, 60 * 5 * 12 * 24 * 30,
//				getFranchisePrintAuthorityResList); // 한달
//		String refreshToken = tokenProvider.generateToken(user, 24 * 60 * 60,
//				getFranchisePrintAuthorityResList);
//
//		return new LoginResultRes(accessToken, refreshToken);
//	}
//
//	public LoginResultRes reissue(HttpServletRequest request) {
//		String token = "";
//
//		Cookie[] cookies = request.getCookies();
//		if (cookies != null) {
//			for (Cookie cookie : cookies) {
//				if ("refreshToken".equals(cookie.getName())) {
//					token = cookie.getValue();
//				}
//			}
//		}
//
//		if (token == null || token.isEmpty()) {
//			throw new TokenException(ExceptionCode.INVALID_TOKEN);
//		}
//
//		Map<String, Object> tokenClaims = tokenProvider.getClaimsFromToken(token);
//
//		int userId = Integer.parseInt(tokenClaims.get("userId").toString());
//
//		Member member = memberMapper.selectByMemberId()
//		user = userMapper.findById(user.getUserId());
//
//		List<GetFranchisePrintAuthorityRes> getFranchisePrintAuthorityResList = new ArrayList<>();
//
//		user.getFranchiseIds().forEach(franchiseId -> {
//			GetFranchisePrintAuthorityRes getFranchisePrintAuthorityRes
//					= franchisePrintAuthorityService.getFranchisePrintAuthority(
//					Long.valueOf(franchiseId));
//
//			getFranchisePrintAuthorityResList.add(getFranchisePrintAuthorityRes);
//		});
//
//		String accessToken = tokenProvider.generateToken(user, 60 * 30,
//				getFranchisePrintAuthorityResList);
////        String accessToken = tokenProvider.generateToken(user, 30); 테스트용
//		String refreshToken = tokenProvider.generateToken(user, 24 * 60 * 60,
//				getFranchisePrintAuthorityResList);
//
//		return new LoginResultRes(accessToken, refreshToken);
//	}
//}
