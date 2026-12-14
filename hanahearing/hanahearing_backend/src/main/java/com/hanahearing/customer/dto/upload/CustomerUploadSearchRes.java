package com.hanahearing.customer.dto.upload;


import com.hanahearing.domain.UnmappedHearingAid;
import java.util.List;
import lombok.Data;

@Data
public class CustomerUploadSearchRes {

	List<UnmappedHearingAid> list;

	int totalCount;

}
