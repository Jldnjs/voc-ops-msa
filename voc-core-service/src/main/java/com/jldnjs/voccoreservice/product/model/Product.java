package com.jldnjs.voccoreservice.product.model;

import com.jldnjs.voccoreservice.global.config.BaseTimeEntity;
import com.jldnjs.voccoreservice.product.dto.ProductDTO;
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

    @Column(length = 20)
    private String color;

    @Column(length = 20)
    private String productCode;

    public Product(ProductDTO.SaveProduct req){
        this.productName = req.productName();
        this.categoryCode = req.categoryCode();
        this.brandCode = req.brandCode();
        this.brandName = req.brandName();
        this.price = req.price();
        this.color = req.color();
        this.productCode = req.productCode();
    }

}
