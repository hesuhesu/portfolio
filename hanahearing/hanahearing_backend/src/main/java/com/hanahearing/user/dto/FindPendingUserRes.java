package com.hanahearing.user.dto;

import com.hanahearing.domain.User;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@AllArgsConstructor
@Builder
public class FindPendingUserRes {
    @Schema(description = "유저 리스트")
    private List<User> userList;

    private int totalCount;

    public static FindPendingUserRes fromEntity(List<User> userList, int totalCount) {
        return FindPendingUserRes.builder()
                .userList(userList)
                .totalCount(totalCount)
                .build();
    }
}
