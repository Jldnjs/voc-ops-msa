package com.jldnjs.voccoreservice.order.dto;

import com.jldnjs.voccoreservice.order.model.Order;

import java.time.LocalDateTime;

public class OrderDTO {

    public record OrderInfo(
            Long orderNo,
            Long memberNo,
            String productNo,
            String status,
            String payMethod,
            Double totalPrice,
            Double discountPrice
    ){}

    public record GetOrderInfo(
        Long orderNo,
        Long memberNo,
        String productNo,
        String status,
        String payMethod,
        Double totalPrice,
        Double discountPrice,
        LocalDateTime createAt
    ){
        public static GetOrderInfo from(Order order){
            return new GetOrderInfo(
                    order.getOrderNo(),
                    order.getMemberNo(),
                    order.getProductNo(),
                    order.getStatus(),
                    order.getPayMethod(),
                    order.getTotalPrice(),
                    order.getDiscountPrice(),
                    order.getCreatedAt()
            );
        }
    }
}
