package com.jldnjs.voccoreservice.product.controller;

import com.jldnjs.voccoreservice.product.dto.ProductDTO;
import com.jldnjs.voccoreservice.product.model.Product;
import com.jldnjs.voccoreservice.product.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/product")
public class ProductController {
    private final ProductService productService;

    @GetMapping("/{productNo}")
    public ProductDTO.GetProdInfo getProduct(@PathVariable("productNo") Long productNo) {
        return productService.getProdInfo(productNo);
    }
}
