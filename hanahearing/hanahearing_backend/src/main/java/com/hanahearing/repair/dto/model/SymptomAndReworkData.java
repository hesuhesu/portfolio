package com.hanahearing.repair.dto.model;

public interface SymptomAndReworkData {

	// 보청기 상태
	String getProductSymptomsAidStatus();

	void setProductSymptomsAidStatus(String value);

	String getProductSymptomsAidStatusName();

	void setProductSymptomsAidStatusName(String value);

	// 음질
	String getProductSymptomsSoundQuality();

	void setProductSymptomsSoundQuality(String value);

	String getProductSymptomsSoundQualityName();

	void setProductSymptomsSoundQualityName(String value);

	// 기능
	String getProductSymptomsFunction();

	void setProductSymptomsFunction(String value);

	String getProductSymptomsFunctionName();

	void setProductSymptomsFunctionName(String value);

	// 쉘 상태
	String getProductSymptomsShellStatus();

	void setProductSymptomsShellStatus(String value);

	String getProductSymptomsShellStatusName();

	void setProductSymptomsShellStatusName(String value);

	// 상담 요청
	String getProductSymptomsConsultation();

	void setProductSymptomsConsultation(String value);

	String getProductSymptomsConsultationName();

	void setProductSymptomsConsultationName(String value);

	// 쉘 재제작 옵션 - 컬러
	String getShellReworkColor();

	void setShellReworkColor(String value);

	String getShellReworkColorName();

	void setShellReworkColorName(String value);

	// 쉘 재제작 옵션 - 방향 교체
	String getShellReworkSide();

	void setShellReworkSide(String value);

	String getShellReworkSideName();

	void setShellReworkSideName(String value);

	// 쉘 재제작 옵션 - 제조사별 기본 옵션
	String getShellReworkOption();

	void setShellReworkOption(String value);

	String getShellReworkOptionName();

	void setShellReworkOptionName(String value);
}
