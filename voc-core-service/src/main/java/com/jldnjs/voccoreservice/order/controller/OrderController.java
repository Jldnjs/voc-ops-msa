package com.jldnjs.voccoreservice.order.controller;

import com.jldnjs.voccoreservice.order.dto.OrderDTO;
import com.jldnjs.voccoreservice.order.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/order")
public class OrderController {
    private final OrderService orderService;

    @GetMapping("/{orderNo}")
    public OrderDTO.GetOrderInfo getOrderInfo(@PathVariable Long orderNo) {
        return orderService.getOrderInfo(orderNo);
    }
}
