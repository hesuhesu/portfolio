package com.hanahearing.taxinvoice.service;

import com.baroservice.ws.SimpleTaxInvoiceEx;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.domain.BarobillTaxInvoiceList;

import java.lang.reflect.Method;
import java.util.Arrays;
import java.util.Optional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/**
 * 바로빌 SimpleTaxInvoiceEx ↔ BarobillTaxInvoiceList 변환 전담.
 */
@Component
@Slf4j
@RequiredArgsConstructor
public class BarobillTaxInvoiceListConverter {

	private final ObjectMapper objectMapper;

	public BarobillTaxInvoiceList toEntity(SimpleTaxInvoiceEx item, String barobillCorpNum, int type) {
		String mgtKey = getMgtKeyFromSimpleTaxInvoiceEx(item);
		String issueDt = Optional.ofNullable(item.getIssueDT()).orElse(null);
		String writeDate = Optional.ofNullable(item.getWriteDate()).orElse(null);
		String invoiceeCorpName = Optional.ofNullable(item.getInvoiceeCorpName()).map(String::trim).orElse(null);
		String payload = null;
		try {
			payload = objectMapper.writeValueAsString(item);
		} catch (Exception ignored) {
			// payload 없이 컬럼만 저장
		}
		BarobillTaxInvoiceList row = new BarobillTaxInvoiceList();
		row.setBarobillCorpNum(barobillCorpNum);
		row.setListType(type);
		row.setMgtKey(mgtKey != null ? mgtKey : "");
		row.setIssueDt(issueDt);
		row.setWriteDate(writeDate);
		row.setInvoiceeCorpName(invoiceeCorpName);
		row.setPayload(payload);
		return row;
	}

	public SimpleTaxInvoiceEx toSimpleTaxInvoiceEx(BarobillTaxInvoiceList row) {
		if (row.getPayload() != null && !row.getPayload().isBlank()) {
			try {
				return objectMapper.readValue(row.getPayload(), SimpleTaxInvoiceEx.class);
			} catch (Exception e) {
				log.trace("payload 역직렬화 실패, 컬럼으로 복원 시도: id={}", row.getId(), e);
			}
		}
		// payload 없으면 컬럼만으로 최소 객체 생성 (SDK에 setter 있을 경우)
		try {
			SimpleTaxInvoiceEx ex = SimpleTaxInvoiceEx.class.getDeclaredConstructor().newInstance();
			setIfExists(ex, "setIssueDT", row.getIssueDt());
			setIfExists(ex, "setWriteDate", row.getWriteDate());
			setIfExists(ex, "setInvoiceeCorpName", row.getInvoiceeCorpName());
			setIfExists(ex, "setMgtKey", row.getMgtKey());
			setIfExists(ex, "setItemKey", row.getMgtKey());
			setIfExists(ex, "setNtsSendKey", row.getMgtKey());
			setIfExists(ex, "setMgtNum", row.getMgtKey());
			return ex;
		} catch (Exception e) {
			log.warn("SimpleTaxInvoiceEx 복원 실패: id={}", row.getId(), e);
			return null;
		}
	}

	public static String getMgtKeyFromSimpleTaxInvoiceEx(SimpleTaxInvoiceEx item) {
		try {
			Method m = item.getClass().getMethod("getNTSSendKey");
			Object v = m.invoke(item);
			if (v != null && v.toString() != null && !v.toString().isBlank()) {
				return v.toString().trim();
			}
		} catch (Exception ignored) {
			// 다음 메서드 시도
		}

		return null;
	}

	public static void setIfExists(Object target, String setterName, Object value) {
		if (value == null) return;
		try {
			Method m = target.getClass().getMethod(setterName, value.getClass());
			m.invoke(target, value);
		} catch (NoSuchMethodException e) {
			try {
				Method m = target.getClass().getMethod(setterName, String.class);
				m.invoke(target, value.toString());
			} catch (Exception ignored) {
			}
		} catch (Exception ignored) {
		}
	}
}
