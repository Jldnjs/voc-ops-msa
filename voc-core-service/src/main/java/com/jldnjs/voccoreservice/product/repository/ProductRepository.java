package com.jldnjs.voccoreservice.product.repository;

import com.jldnjs.voccoreservice.product.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
}
