package com.hanahearing.hqprocesshistory.service;


import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.domain.HqProcessHistory;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.hqprocesshistory.dto.SearchHqProcessHistoryReq;
import com.hanahearing.hqprocesshistory.dto.SearchHqProcessHistoryRes;
import com.hanahearing.hqprocesshistory.mapper.HqProcessHistoryMapper;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class HqProcessHistoryService {

	private final HqProcessHistoryMapper hqProcessHistoryMapper;

	private static final Map<String, String> HQ_PROCESS_HISTORY_LIST_SORT = Map.of(
			"centerName", ListSortUtils.text("f.center_name"),
			"type", "h.type",
			"chargeName", ListSortUtils.text("u.name"),
			"createdAt", "h.created_at",
			"hqProcessHistoryId", "h.hq_process_history_id");

	public SearchHqProcessHistoryRes searchHqProcessHistory(SearchHqProcessHistoryReq req) {

		// 전체 조회(-1)를 null로 정규화하여 Mapper에서 franchise_id 조건 미적용
		if (req.getFranchiseId() != null && req.getFranchiseId() == -1) {
			req.setFranchiseId(null);
		}

		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				HQ_PROCESS_HISTORY_LIST_SORT,
				"h.created_at DESC, h.hq_process_history_id DESC"));

		List<HqProcessHistory> list = hqProcessHistoryMapper.getHqProcessHistoryList(req);

		int totalCount = hqProcessHistoryMapper.getHqProcessHistoryListCount(req);

		SearchHqProcessHistoryRes result = new SearchHqProcessHistoryRes();

		result.setList(list);
		result.setTotalCount(totalCount);

		return result;


	}


	public void createHqProcessHistory(HqProcessHistory hqProcessHistory) {

		if (hqProcessHistory.getFranchiseId() == null) {
			throw new CommonException(ExceptionCode.MISSING_FRANCHISE_ID);
		}

		if (hqProcessHistory.getChargeId() == null) {
			throw new CommonException(ExceptionCode.MISSING_CHARGE_ID);
		}
		

		hqProcessHistoryMapper.insertHqProcessHistory(hqProcessHistory);

	}

	public void toHqProcessHistory(Integer franchiseId, String type, Integer chargeId, Long typePk) {
		HqProcessHistory history = HqProcessHistory.builder()
				.franchiseId(franchiseId)
				.type(type)
				.chargeId(chargeId)
				.typePk(typePk)
				.createdAt(LocalDateTime.now())
				.build();

		createHqProcessHistory(history);
	}

}
