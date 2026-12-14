package com.hanahearing.repair.service;

import com.hanahearing.repair.dto.model.SymptomAndReworkData;
import java.util.Arrays;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;

public class RepairUtil {

	private static final Map<String, String> AID_STATUS_MAP = Map.of(
			"1", "작동 안됨", "2", "파손", "3", "배터리 소모 많음", "4", "간혈적 작동 중단",
			"5", "청소", "6", "기기점검", "7", "기타"
	);

	private static final Map<String, String> SOUND_QUALITY_MAP = Map.of(
			"1", "소리 약함(출력 약함)", "2", "소리 약함(출력 강함)", "3", "배소리 울림(저음 강함)",
			"4", "소리 찢어짐(고음 강함)", "5", "잡음", "6", "그 외 음질 불량"
	);

	private static final Map<String, String> FUNCTION_MAP = Map.of(
			"1", "볼륨 조절기 불량", "2", "음량 조절장치 불량", "3", "배터리 도어핀 불량", "4", "하우징 불량",
			"5", "후크 불량", "6", "손잡이 파손", "7", "피팅 불량", "8", "배터리 도어 불량"
	);

	private static final Map<String, String> SHELL_STATUS_MAP = Map.of(
			"1", "통증", "2", "파손", "3", "피드백 발생", "4", "크기 작음(헐거움)", "5", "크기 큼(튀어나옴)",
			"6", "코팅", "7", "커널 부분 김", "8", "커널 부분 짧음", "9", "벤트 추가", "10", "방향 교체"
	);

	private static final Map<String, String> CONSULTATION_MAP = Map.of(
			"1", "쉘팅", "2", "제작됨", "3", "고객 지원됨", "4", "수리비 발생시 전화 요망"
	);

	private static final Map<String, String> COLOR_MAP = Map.of(
			"1", "레드", "2", "핑크", "3", "블랙", "4", "블루", "5", "베이지"
	);

	private static final Map<String, String> SIDE_MAP = Map.of(
			"1", "그대로", "2", "오른쪽", "3", "왼쪽"
	);

	private static final Map<String, String> OPTION_MAP = Map.of(
			"1", "Two Vent1(1.4mm)", "2", "On Vent(0.7mm)", "3", "No Vent(벤트 없음)", "4", "IROS(최대)"
	);

	private static String mapCodes(String codeString, Map<String, String> codeMap) {
		if (codeString == null || codeString.isBlank()) {
			return "";
		}

		return Arrays.stream(codeString.split("\\|"))
				.map(String::trim)
				.map(codeMap::get)
				.filter(Objects::nonNull)
				.collect(Collectors.joining(", "));
	}

	// 증상 및 재제작 Index에 따라 증상, 재제작명 매핑
	public static void repairMappingSymptomsAndRework(SymptomAndReworkData res) {
		res.setProductSymptomsAidStatusName(
				mapCodes(res.getProductSymptomsAidStatus(), AID_STATUS_MAP));
		res.setProductSymptomsSoundQualityName(
				mapCodes(res.getProductSymptomsSoundQuality(), SOUND_QUALITY_MAP));
		res.setProductSymptomsFunctionName(mapCodes(res.getProductSymptomsFunction(), FUNCTION_MAP));
		res.setProductSymptomsShellStatusName(
				mapCodes(res.getProductSymptomsShellStatus(), SHELL_STATUS_MAP));
		res.setProductSymptomsConsultationName(
				mapCodes(res.getProductSymptomsConsultation(), CONSULTATION_MAP));
		res.setShellReworkColorName(mapCodes(res.getShellReworkColor(), COLOR_MAP));
		res.setShellReworkSideName(mapCodes(res.getShellReworkSide(), SIDE_MAP));
		res.setShellReworkOptionName(mapCodes(res.getShellReworkOption(), OPTION_MAP));
	}
}
