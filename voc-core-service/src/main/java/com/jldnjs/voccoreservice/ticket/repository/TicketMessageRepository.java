package com.jldnjs.voccoreservice.ticket.repository;

import com.jldnjs.voccoreservice.ticket.model.TicketMessage;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TicketMessageRepository extends JpaRepository<TicketMessage, Long> {
}
