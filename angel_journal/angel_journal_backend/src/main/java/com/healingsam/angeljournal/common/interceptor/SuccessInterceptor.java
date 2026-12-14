//package com.healingsam.angeljournal.common.interceptor;
//
//import com.healingsam.angeljournal.user.member.service.MemberService;
//import jakarta.servlet.FilterChain;
//import jakarta.servlet.ServletException;
//import jakarta.servlet.http.HttpServletRequest;
//import jakarta.servlet.http.HttpServletResponse;
//import java.io.IOException;
//import lombok.RequiredArgsConstructor;
//import org.springframework.stereotype.Component;
//import org.springframework.web.filter.OncePerRequestFilter;
//
//@Component
//@RequiredArgsConstructor
//public class SuccessInterceptor extends OncePerRequestFilter {
//
//    private final MemberService memberService;
//
//    @Override
//    protected void doFilterInternal(
//        HttpServletRequest request,
//        HttpServletResponse response,
//        FilterChain filterChain
//    ) throws ServletException, IOException {
//
//        trackMenu();
//
//        filterChain.doFilter(request, response);
//
//    }
//
//    // 현재 사용중인 메뉴 정보 업데이트
//    private void trackMenu() {
//        memberService.updateUsingMenu();
//    }
//}
