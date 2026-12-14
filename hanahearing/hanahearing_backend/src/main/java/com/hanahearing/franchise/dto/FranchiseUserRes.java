package com.hanahearing.franchise.dto;

import com.hanahearing.domain.UserFranchise;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.Data;

@Data
public class FranchiseUserRes {

	@Schema(description = "유저 id")
	private int userId;

	@Schema(description = "로그인 id")
	private String loginId;

	@Schema(description = "이름")
	private String name;

	@Schema(description = "휴대전화")
	private String mobilePhone;

	@Schema(description = "이메일")
	private String email;

	@Schema(description = "사용자 타입")
	private String role;

	@Schema(description = "사용 여부 / Y.비활성 , N.활성")
	private Boolean isDeleted;

	@Schema(description = "등록일")
	private String registeredAt;

	@Schema(description = "게시판 읽음처리 제외 여부")
	private Boolean isBoardExcluded;

	private Boolean mainFlag;

	@Schema(description = "유저 가맹점 목록")
	List<UserFranchise> userFranchiseList;

	@Schema(description = "제조사 ID 목록 (role=4인 경우)")
	private List<Integer> manufacturerIds;


}
