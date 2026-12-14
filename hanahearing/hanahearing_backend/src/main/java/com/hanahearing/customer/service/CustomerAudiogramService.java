package com.hanahearing.customer.service;


import com.hanahearing.customer.mapper.CustomerAudiogramMapper;
import com.hanahearing.domain.Audiogram;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CustomerAudiogramService {

	private final CustomerAudiogramMapper customerAudiogramMapper;

	public Audiogram getCustomerAudiogramDefault(Long customerId){
		return customerAudiogramMapper.getDefaultAudiogram(customerId);
	}

	public List<Audiogram> getCustomerAudiogramList(Long customerId){
		return customerAudiogramMapper.getAudiogramList(customerId);
	}

	public void insertCustomerAudiogram(Audiogram audiogram) {
		customerAudiogramMapper.insertAudiogram(audiogram);
	}

	public void updateCustomerAudiogram(Audiogram audiogram) {
		customerAudiogramMapper.updateAudiogram(audiogram);
	}

	public void deleteCustomerAudiogram(Long audiogramId) {
		customerAudiogramMapper.deleteAudiogram(audiogramId);
	}
}
