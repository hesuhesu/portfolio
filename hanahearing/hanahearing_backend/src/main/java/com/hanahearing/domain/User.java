package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.*;

import java.time.LocalDate;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class User {
    @Schema(description = "pk")
    private Integer userId;

    @Schema(description = "로그인 ID")
    private String loginId;

    @Schema(description = "패스워드")
    private String password;

    @Schema(description = "이름")
    private String name;

    @Schema(description = "전화번호")
    private String mobilePhone;

    @Schema(description = "이메일")
    private String email;

    private LocalDate registeredAt;

    private LocalDate updatedAt;

    private boolean isDeleted;

    @Schema(description = "권한 1 : 본부, 2 : 가맹점주, 3 : 가맹점 직원, 4 : 제조사용")
    private String role; // 1 : 본부, 2 : 가맹점주, 3 : 가맹점 직원, 4 : 제조사용

    @Schema(description = "상태 P : 승인 대기, A : 승인 완료, R : 거절됨")
    private String status; // P : 승인 대기, A : 승인 완료, R : 거절됨

    @Schema(description = "게시판 읽음처리 제외 여부 (향후 survey 등 다른 게시판에도 적용)")
    private Boolean isBoardExcluded;

    @Schema(description = "가맹점명")
    private String centerName; // 가맹점명

    @Schema(description = "가맹점 PK")
    private List<Integer> franchiseIds;

    @Schema(description = "제조사 ID 목록 (제조사 계정인 경우)")
    private List<Integer> manufacturerIds;

    @Schema(description = "제조사명 목록 (제조사 계정인 경우)")
    private List<String> manufacturerNames;
}
