package com.hanahearing.common.valid;

import static org.assertj.core.api.Assertions.assertThat;

import com.hanahearing.domain.User;
import java.util.List;
import org.junit.jupiter.api.Test;

class UserFranchiseAccessTest {

	@Test
	void canAccessFranchise_allowsAssignedFranchise() {
		User user = new User();
		user.setFranchiseIds(List.of(4, 8));
		assertThat(UserFranchiseAccess.canAccessFranchise(user, 4)).isTrue();
	}

	@Test
	void canAccessFranchise_allowsWhenJwtHas9999() {
		User user = new User();
		user.setFranchiseIds(List.of(9999));
		assertThat(UserFranchiseAccess.canAccessFranchise(user, 4)).isTrue();
	}

	@Test
	void canAccessFranchise_allowsHqRole() {
		User user = new User();
		user.setRole("1");
		user.setFranchiseIds(List.of());
		assertThat(UserFranchiseAccess.canAccessFranchise(user, 4)).isTrue();
	}

	@Test
	void canAccessFranchise_deniesUnassignedFranchise() {
		User user = new User();
		user.setFranchiseIds(List.of(4));
		assertThat(UserFranchiseAccess.canAccessFranchise(user, 99)).isFalse();
	}

	@Test
	void canAccessFranchise_listOnly_allows9999() {
		assertThat(UserFranchiseAccess.canAccessFranchise(List.of(9999), 10)).isTrue();
	}

	@Test
	void hasGlobalFranchiseScope_trueFor9999OrHqRole() {
		User hqRole = new User();
		hqRole.setRole("1");
		User globalJwt = new User();
		globalJwt.setFranchiseIds(List.of(9999));
		User store = new User();
		store.setFranchiseIds(List.of(4));
		assertThat(UserFranchiseAccess.hasGlobalFranchiseScope(hqRole)).isTrue();
		assertThat(UserFranchiseAccess.hasGlobalFranchiseScope(globalJwt)).isTrue();
		assertThat(UserFranchiseAccess.hasGlobalFranchiseScope(store)).isFalse();
	}
}
