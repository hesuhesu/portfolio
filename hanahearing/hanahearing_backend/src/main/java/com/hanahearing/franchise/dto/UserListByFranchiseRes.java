package com.hanahearing.franchise.dto;


import java.util.List;
import lombok.Data;

@Data
public class UserListByFranchiseRes {

	List<FranchiseUserRes> list;

	int totalCount;

}
