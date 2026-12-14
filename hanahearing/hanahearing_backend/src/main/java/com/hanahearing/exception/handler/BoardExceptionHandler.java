package com.hanahearing.exception.handler;

import com.hanahearing.common.valid.UserFranchiseAccess;
import com.hanahearing.domain.Inquiry;
import com.hanahearing.domain.User;
import com.hanahearing.exception.MatchingDataException;
import com.hanahearing.exception.UserAuthorizationException;

import java.util.List;
import java.util.Objects;

public class BoardExceptionHandler {
    // NOTE : 해당 유저가 해당 가맹점에 속해 있는 지 검사
    public static void validateAuthorizationForInquiryComment(List<Integer> franchiseIdList, Integer franchiseId, Inquiry inquiry, User user){
        if(user.getRole().equals("1")){
            return;
        }

        if(!Objects.equals(franchiseId, inquiry.getFranchiseId())){
            throw new MatchingDataException("현재 가맹점과 게시글을 작성한 가맹점");
        }

        if(!UserFranchiseAccess.canAccessFranchise(franchiseIdList, franchiseId)){
            throw new UserAuthorizationException("해당 가맹점에 속한 유저가 아니므로 해당 1대1문의 댓글 작성");
        }
    }

    public static void validateAuthorizationUpdateInquiry(Integer authorId, User user){
        if(!user.getUserId().equals(authorId)){
            throw new UserAuthorizationException("본인의 1대1문의 게시글이 아니므로, 수정 권한");
        }
    }

    public static void validateAuthorizationDeleteInquiry(Integer authorId, User user){
        if(!user.getUserId().equals(authorId) && !user.getRole().equals("1")){
            throw new UserAuthorizationException("1대1 문의 게시글 삭제 권한");
        }
    }
}
