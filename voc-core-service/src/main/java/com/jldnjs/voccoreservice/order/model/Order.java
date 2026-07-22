package com.jldnjs.voccoreservice.order.model;

import com.jldnjs.voccoreservice.global.config.BaseTimeEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;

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

    @Column(nullable = false)
    private Long productNo;

    @Column(nullable = false, length = 20)
    private String status;

}
