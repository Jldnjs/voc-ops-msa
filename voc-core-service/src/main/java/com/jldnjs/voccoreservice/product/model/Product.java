package com.jldnjs.voccoreservice.product.model;

import com.jldnjs.voccoreservice.global.config.BaseTimeEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name="product")
@Getter
@NoArgsConstructor
public class Product extends BaseTimeEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long productNo;

    @Column(nullable = false)
    private String productName;

    @Column(nullable = false, length = 20)
    private String categoryCode;

    @Column(nullable = false, length = 20)
    private String brandCode;

    @Column(nullable = false)
    private String brandName;

    @Column(nullable = false)
    private double price;

}
