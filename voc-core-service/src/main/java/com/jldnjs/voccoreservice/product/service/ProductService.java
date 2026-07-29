package com.jldnjs.voccoreservice.product.service;

import com.jldnjs.voccoreservice.product.dto.ProductDTO;
import com.jldnjs.voccoreservice.product.model.Product;
import com.jldnjs.voccoreservice.product.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ProductService {
    private final ProductRepository productRepository;

    public ProductDTO.GetProdInfo getProdInfo(Long productId) {
        Product product = productRepository.findById(productId).
                orElseThrow(() -> new IllegalArgumentException("해당하는 상품이 없습니다."));
        return ProductDTO.GetProdInfo.from(product);
    }

}
