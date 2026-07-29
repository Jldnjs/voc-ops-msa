package com.jldnjs.voccoreservice.ticket.repository;

import com.jldnjs.voccoreservice.ticket.model.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TicketRepository extends JpaRepository<Ticket, Long> {
}
