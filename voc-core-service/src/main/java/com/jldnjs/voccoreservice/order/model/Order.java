package com.jldnjs.voccoreservice.order.model;

import com.jldnjs.voccoreservice.global.config.BaseTimeEntity;
import com.jldnjs.voccoreservice.order.dto.OrderDTO;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.springframework.boot.jackson.autoconfigure.JacksonProperties;

import java.util.HashMap;
import java.util.Map;

@Entity
@Table(name="orders")
@Getter
@NoArgsConstructor
public class Order extends BaseTimeEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long orderNo;

    @Column(nullable = false)
    private Long memberNo;

    @Column(columnDefinition = "jsonb",nullable = false)
    private String productNo;

    @Column(nullable = false, length = 20)
    private String status;

    @Column(nullable = false, length = 20)
    private String payMethod;

    @Column(nullable = false)
    private Double totalPrice;

    @Column
    private Double discountPrice;

    public Order(OrderDTO.OrderInfo orderInfo) {
        this.orderNo = orderInfo.orderNo();
        this.memberNo = orderInfo.memberNo();
        this.productNo = orderInfo.productNo();
        this.status = orderInfo.status();
        this.payMethod = orderInfo.payMethod();
        this.totalPrice = orderInfo.totalPrice();
        this.discountPrice = orderInfo.discountPrice();

    }

}
