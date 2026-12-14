package com.hanahearing.board.policy;

import com.hanahearing.board.enums.NoticeTargetBrand;
import com.hanahearing.common.utils.FranchiseCodeUtils;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.User;
import com.hanahearing.domain.UserFranchise;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/** 공지 targetBrand 해석·가맹 가시성 정책 */
@Component
@RequiredArgsConstructor
public class NoticeTargetBrandPolicy {

	private final FranchiseMapper franchiseMapper;

	/**
	 * 등록 시 대상 브랜드.
	 * - 본부: 요청값(기본 ALL)
	 * - 직영(H/HH): HANA/CARE 요청 허용(ALL 불가)
	 * - 그 외 가맹: 선택 가맹점 franchise_brand 고정
	 */
	public NoticeTargetBrand resolveForCreate(User user, Integer franchiseId, NoticeTargetBrand requested) {
		if ("1".equals(user.getRole())) {
			return requested != null ? requested : NoticeTargetBrand.ALL;
		}
		Franchise franchise = franchiseMapper.getFranchiseDetail(franchiseId);
		if (isDirectFranchise(franchise)
				&& (requested == NoticeTargetBrand.HANA || requested == NoticeTargetBrand.CARE)) {
			return requested;
		}
		return NoticeTargetBrand.fromFranchiseBrand(franchise != null ? franchise.getFranchiseBrand() : null);
	}

	/**
	 * 가맹 수정: 직영은 HANA/CARE 요청 유지, 일반 가맹은 소속 브랜드와 맞을 때만 유지.
	 */
	public NoticeTargetBrand resolveForFranchiseUpdate(User user, NoticeTargetBrand requested) {
		if (requested == NoticeTargetBrand.HANA || requested == NoticeTargetBrand.CARE) {
			if (hasDirectFranchise(user.getUserId()) || canView(user.getUserId(), requested)) {
				return requested;
			}
		}
		return resolveWriterBrand(user);
	}

	/** 가맹 작성자: 소속 franchise_brand → HANA/CARE (ALL 불가) */
	public NoticeTargetBrand resolveWriterBrand(User user) {
		List<UserFranchise> userFranchises = franchiseMapper.getUserFranchise(user.getUserId());
		if (userFranchises != null) {
			for (UserFranchise uf : userFranchises) {
				if (uf.getFranchiseId() == 9999) {
					continue;
				}
				Franchise franchise = franchiseMapper.getFranchiseDetail(uf.getFranchiseId());
				if (franchise != null && franchise.getFranchiseBrand() != null
						&& !franchise.getFranchiseBrand().isBlank()) {
					return NoticeTargetBrand.fromFranchiseBrand(franchise.getFranchiseBrand());
				}
			}
		}
		return NoticeTargetBrand.HANA;
	}

	/** 가맹 사용자의 소속 franchise_brand 가 공지 targetBrand 와 맞는지 */
	public boolean canView(Integer userId, NoticeTargetBrand targetBrand) {
		if (targetBrand == null || targetBrand == NoticeTargetBrand.ALL) {
			return true;
		}
		List<UserFranchise> userFranchises = franchiseMapper.getUserFranchise(userId);
		if (userFranchises == null || userFranchises.isEmpty()) {
			return false;
		}
		String expected = targetBrand.name();
		for (UserFranchise uf : userFranchises) {
			if (uf.getFranchiseId() == 9999) {
				continue;
			}
			Franchise franchise = franchiseMapper.getFranchiseDetail(uf.getFranchiseId());
			if (franchise != null && expected.equals(franchise.getFranchiseBrand())) {
				return true;
			}
		}
		return false;
	}

	/** 직영 가맹점(franchise_code=H/HH) 여부 */
	public boolean isDirectFranchise(Franchise franchise) {
		return franchise != null
				&& FranchiseCodeUtils.isDirectOwnedCenter(franchise.getFranchiseCode());
	}

	/** 사용자 소속 중 직영(H/HH)이 하나라도 있으면 true */
	public boolean hasDirectFranchise(Integer userId) {
		List<UserFranchise> userFranchises = franchiseMapper.getUserFranchise(userId);
		if (userFranchises == null) {
			return false;
		}
		for (UserFranchise uf : userFranchises) {
			if (uf.getFranchiseId() == 9999) {
				continue;
			}
			Franchise franchise = franchiseMapper.getFranchiseDetail(uf.getFranchiseId());
			if (isDirectFranchise(franchise)) {
				return true;
			}
		}
		return false;
	}
}
