package com.healingsam.angeljournal.user.member.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.stream.Collectors;

/**
 * 작성자 정보 DTO
 * OWNER 또는 ADMIN 권한을 가진 사용자에게만 제공됩니다.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "작성자 정보 (OWNER/ADMIN 전용)")
public class AuthorInfo {

    @Schema(description = "작성자 이름", example = "홍길동")
    private String name;

    @Schema(description = "작성자 회원 ID", example = "user123")
    private String memberId;

    @Schema(description = "작성자 회원 OID", example = "123")
    private Integer memberOid;

    @Schema(description = "회원 권한레벨 (S: 최고관리자, A: 관리자, M: 일반)", example = "A")
    private String authLevel;

    @Schema(description = "회원 레벨(힐링샘)", example = "30")
    private Integer level;

    @Schema(description = "작성자 이메일", example = "user@example.com")
    private String email;

    @Schema(description = "작성자 연락처", example = "010-1234-5678")
    private String tel;

    @Schema(description = "관리자 메모", example = "특이사항 없음")
    private String adminMemo;

    @Schema(description = "작성자가 소속된 학교 목록")
    private List<SchoolInfo> schools;

    /**
     * MemberRes를 AuthorInfo로 변환
     *
     * @param memberRes 회원 정보
     * @return AuthorInfo
     */
    public static AuthorInfo from(MemberRes memberRes) {
        if (memberRes == null) {
            return null;
        }

        // MemberRes.SchoolInfo를 AuthorInfo.SchoolInfo로 변환
        List<SchoolInfo> schools = memberRes.getSchoolList().stream()
            .map(schoolInfo -> SchoolInfo.builder()
                .schoolName(schoolInfo.getName())
                .address((schoolInfo.getAddr1() != null ? schoolInfo.getAddr1() : "") + " " +
                    (schoolInfo.getAddr2() != null ? schoolInfo.getAddr2() : ""))
                .roomTel(schoolInfo.getRoomTel())
                .build())
            .collect(Collectors.toList());

        return AuthorInfo.builder()
            .name(memberRes.getName())
            .memberId(memberRes.getMemberId())
            .memberOid(memberRes.getOid())
            .authLevel(memberRes.getAuthLevel())
            .level(memberRes.getLevel())
            .email(memberRes.getEmail())
            .tel(memberRes.getMobilePhone())
            .adminMemo(memberRes.getAdminMemo())
            .schools(schools)
            .build();
    }

    /**
     * 작성자 소속 학교 정보
     */
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    @Schema(description = "학교 정보")
    public static class SchoolInfo {

        @Schema(description = "학교명", example = "서울초등학교")
        private String schoolName;

        @Schema(description = "학교 주소", example = "서울시 강남구 테헤란로 123")
        private String address;

        @Schema(description = "보건실 연락처", example = "02-1234-5678")
        private String roomTel;
    }
}
