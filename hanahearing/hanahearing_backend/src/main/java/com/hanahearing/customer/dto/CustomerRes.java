package com.hanahearing.customer.dto;


import com.hanahearing.domain.Customer;
import com.hanahearing.domain.CustomerAddress;
import com.hanahearing.domain.CustomerExtraInfo;
import com.hanahearing.domain.CustomerFile;
import com.hanahearing.domain.CustomerHearingAid;
import com.hanahearing.domain.CustomerPhoneNumber;
import com.hanahearing.domain.CustomerTermsAgreement;
import com.hanahearing.customer.mobileappcode.dto.MoAppCodeSummary;
import java.util.List;
import lombok.Data;

@Data
public class CustomerRes {

	Customer customerInfo;

	CustomerTermsAgreement customerTermsAgreement;

	List<CustomerAddress> customerAddressList;

	List<CustomerPhoneNumber> customerPhoneNumberList;

	List<CustomerExtraInfo> customerExtraInfoList;

	List<CustomerHearingAid> customerHearingAidList;

	CustomerFile customerProfilePhoto;

	CustomerFile audioGramFile;

	/** 개인정보 동의 서명 이미지 (customer_file.file_type = 6) */
	CustomerFile customerSignFile;

	List<CustomerFile> leftEarPhotoFile;

	List<CustomerFile> rightEarPhotoFile;

	List<CustomerFile> photoFile;

	List<CustomerHearingAid> customerExperienceHearingAidList;

	MoAppCodeSummary moAppCode;

}
