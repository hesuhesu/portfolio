package com.material.user.auth.mapper;

import org.apache.ibatis.annotations.Mapper;

import com.material.user.auth.dto.res.LoginRes;

@Mapper
public interface AuthMapper {

	LoginRes signInWithKakao(String uid);
	
	void signUpWithKakao(String uid, String uemail, String uname, String uphone);
	
	int checkUserHasCompany(String uid);
	
	LoginRes checkUserUstatus(String uid);

}
