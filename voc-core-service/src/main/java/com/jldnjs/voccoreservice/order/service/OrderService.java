package com.jldnjs.voccoreservice.order.service;

import com.jldnjs.voccoreservice.order.dto.OrderDTO;
import com.jldnjs.voccoreservice.order.model.Order;
import com.jldnjs.voccoreservice.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;

    public OrderDTO.GetOrderInfo getOrderInfo(Long orderId) {
        if(orderId == null) {
            throw new IllegalArgumentException("해당 주문번호가 존재하지 않습니다.");
        }
        Order order = orderRepository.findById(orderId).orElseThrow(() -> new IllegalArgumentException("해당 주문번호가 존재하지 않습니다."));
        return OrderDTO.GetOrderInfo.from(order);
    }
}
