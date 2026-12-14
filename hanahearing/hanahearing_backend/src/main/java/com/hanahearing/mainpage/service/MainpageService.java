package com.hanahearing.mainpage.service;

import com.hanahearing.customer.dto.memo.Memo;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.mainpage.dto.model.MainpageReserveData;
import com.hanahearing.mainpage.dto.model.MainpageReserveMap;
import com.hanahearing.mainpage.dto.request.GetMainPageMemoDetailReq;
import com.hanahearing.mainpage.dto.request.GetMainPageMemoReq;
import com.hanahearing.mainpage.dto.request.GetMainpageCalendarReq;
import com.hanahearing.mainpage.dto.response.GetMainpageCalendarRes;
import com.hanahearing.mainpage.mapper.MainpageMapper;
import com.hanahearing.product.mapper.ProductMapper;
import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class MainpageService {

	private final MainpageMapper mainpageMapper;
	private final ProductMapper productMapper;
	private final CustomerMapper customerMapper;

	public GetMainpageCalendarRes getMainCalendar(GetMainpageCalendarReq req) {
		List<MainpageReserveData> reserveDataList = mainpageMapper.getMainCalendar(req);

		reserveDataList.forEach(x -> x.getHearingAidInfoList().forEach(aid -> aid.setProductDetailData(
				productMapper.findProductInfoByProductId(aid.getProductId())
		)));

		Map<LocalDate, List<MainpageReserveData>> groupedByDate = reserveDataList.stream()
				.collect(Collectors.groupingBy(r -> r.getReserveAt().toLocalDate()));

		List<MainpageReserveMap> reserveList = new java.util.ArrayList<>(
				groupedByDate.entrySet().stream()
						.map(e -> MainpageReserveMap.builder()
								.date(e.getKey())
								.reserveDataList(e.getValue())
								.build())
						.toList());
		reserveList.sort(Comparator.comparing(MainpageReserveMap::getDate));

		return GetMainpageCalendarRes.builder().reserveList(reserveList)
				.build();
	}

	@Transactional(readOnly = true)
	public List<Memo> getMainCalendarMemo(GetMainPageMemoReq req) {
		return customerMapper.getMainPageMemoList(req);
	}

	@Transactional(readOnly = true)
	public Memo getMainCalendarMemoDetail(GetMainPageMemoDetailReq req) {
		return customerMapper.getMainPageMemoDetail(req.getMemoId());
	}

	@Transactional
	public Memo checkCalendarMemo(GetMainPageMemoDetailReq req) {
		customerMapper.updateMemoIsCheck(req.getMemoId());
		return customerMapper.getMainPageMemoDetail(req.getMemoId());
	}

	/** 메모 확인 해제(미확인 처리) */
	@Transactional
	public Memo uncheckCalendarMemo(GetMainPageMemoDetailReq req) {
		customerMapper.updateMemoUncheck(req.getMemoId());
		return customerMapper.getMainPageMemoDetail(req.getMemoId());
	}
}
