package com.jldnjs.voccoreservice.order.repository;

import com.jldnjs.voccoreservice.order.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderRepository extends JpaRepository<Order, Long> {
}
