package com.jldnjs.voccoreservice.ticket.service;

import com.jldnjs.voccoreservice.ticket.dto.AiServiceDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

@Service
@RequiredArgsConstructor
public class AiServiceClient {
    private final WebClient webClient;

    public AiServiceDTO.AiResponse sendMessage(AiServiceDTO.AiRequest request){
        return webClient.post()
                .uri("/api/chat/sendMessage")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(AiServiceDTO.AiResponse.class)
                .block();
    }
}
