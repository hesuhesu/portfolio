package com.hanahearing.exception.handler;

import com.hanahearing.domain.User;
import com.hanahearing.exception.ExceededLengthException;
import com.hanahearing.exception.InvalidFormException;
import com.hanahearing.exception.UserAuthenticationException;
import com.hanahearing.exception.UserAuthorizationException;
import com.hanahearing.user.dto.SignUpRequest;
import com.hanahearing.user.dto.UpdateUserStatusReq;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class UserExceptionHandler {
    public static void validateLoginUserStatus(User user) {
        if (user.getStatus().equals("R")) {
            throw new UserAuthenticationException("회원가입 승인이 거절되어 ");
        }
        if (user.getStatus().equals("P")) {
            throw new UserAuthenticationException("회원가입 승인이 대기중이므로 ");
        }

    }


    public static void validateUserStatus(User user){
        if(!user.getStatus().equals("A")){
            throw new UserAuthorizationException("승인된 회원 전용");
        }
    }

    public static void validateUserOfHQRole(User user){
        if(!user.getRole().equals("1")){
            throw new UserAuthorizationException("본점 전용");
        }
    }

    public static void validateUserOfStoreRole(User user){
        if(!user.getRole().equals("2")){
            throw new UserAuthorizationException("가맹점주 전용");
        }
    }

    public static void validateUserStatusReq(User user, UpdateUserStatusReq req){
        if(!user.getStatus().equals("A") || user.getRole().equals("3")){
            throw new UserAuthorizationException("유저 상태 변경");
        }

        if(user.getRole().equals("1")){
            if(!req.getRole().equals("2")){
                throw new UserAuthorizationException("해당 유저에 대한 상태 변경");
            }
        }

        if(user.getRole().equals("2")){
            if(!req.getRole().equals("3")){
                throw new UserAuthorizationException("해당 유저에 대한 상태 변경");
            }
        }
    }

    /** 회원가입·비밀번호 변경 등 공통: 영문/숫자/특수문자 중 2종 이상, 8~16자 */
    public static void validatePasswordPolicy(String password) {
        if (password == null || password.length() < 8 || password.length() > 16) {
            throw new InvalidFormException("패스워드");
        }
        boolean hasLetter = password.matches(".*[a-zA-Z].*");
        boolean hasDigit = password.matches(".*\\d.*");
        boolean hasSpecial = password.matches(".*[!@#$%^&*(),.?\":{}|<>\\[\\]\\\\/~`_+=\\-].*");

        int count = 0;
        if (hasLetter) count++;
        if (hasDigit) count++;
        if (hasSpecial) count++;

        if (count < 2) {
            throw new InvalidFormException("패스워드");
        }
    }

    public static void validateSignUpReq(SignUpRequest req) {
        if(req.getLoginId().length() > 255){
            throw new ExceededLengthException("로그인 아이디가");
        }

        if(req.getName().length() > 50){
            throw new ExceededLengthException("이름이");
        }

        validatePasswordPolicy(req.getPassword());

        if(req.getMobilePhone().length() > 50){
            throw new ExceededLengthException("휴대폰 번호");
        }

        if(req.getEmail().length() > 500){
            throw new ExceededLengthException("이메일");
        }

        validateEmailForm(req.getEmail());

        if(!req.getRole().equals("1") && !req.getRole().equals("2") && !req.getRole().equals("3")) {
            throw new InvalidFormException("직급");
        }
    }

    public static void validateEmailForm(String email) {
        String emailRegex = "^[a-zA-Z0-9_+&*-]+(?:\\.[a-zA-Z0-9_+&*-]+)*@(?:[a-zA-Z0-9-]+\\.)+[a-zA-Z]{2,7}$"; /// 이메일 정규식 패턴

        Pattern pattern = Pattern.compile(emailRegex);
        Matcher matcher = pattern.matcher(email);

        if(!matcher.matches()){
            throw new InvalidFormException("이메일 형식");
        }
    }

}
