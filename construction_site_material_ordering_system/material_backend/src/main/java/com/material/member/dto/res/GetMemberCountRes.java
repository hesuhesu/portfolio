package com.material.member.dto.res;

import java.util.List;

import com.material.common.TotalCountRes;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Data
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
public class GetMemberCountRes extends TotalCountRes{

	private List<GetMemberRes> list;
   
}
