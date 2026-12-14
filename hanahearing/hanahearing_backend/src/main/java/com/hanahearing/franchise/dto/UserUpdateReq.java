package com.hanahearing.franchise.dto;


import com.hanahearing.domain.UserFranchise;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.Data;

@Data
public class UserUpdateReq {

	private int userId;
	@Schema(description = "휴대전화")
	private String mobilePhone;
	@Schema(description = "직급")
	private String role;
	@Schema(description = "메일")
	private String email;
	@Schema(description = "사용 여부 / Y.비활성 , N.활성")
	private String isDeleted;

	@Schema(description = "유저 가맹점 목록")
	List<UserFranchise> userFranchiseList;

}
