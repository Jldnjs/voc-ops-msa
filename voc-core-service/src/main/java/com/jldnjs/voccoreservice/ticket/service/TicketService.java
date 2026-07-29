package com.jldnjs.voccoreservice.ticket.service;

import com.jldnjs.voccoreservice.order.dto.OrderDTO;
import com.jldnjs.voccoreservice.order.service.OrderService;
import com.jldnjs.voccoreservice.product.dto.ProductDTO;
import com.jldnjs.voccoreservice.product.model.Product;
import com.jldnjs.voccoreservice.product.service.ProductService;
import com.jldnjs.voccoreservice.ticket.dto.TicketDTO;
import com.jldnjs.voccoreservice.ticket.model.Ticket;
import com.jldnjs.voccoreservice.ticket.repository.TicketRepository;
import com.jldnjs.voccoreservice.user.dto.UserProfileRequest;
import com.jldnjs.voccoreservice.user.model.User;
import com.jldnjs.voccoreservice.user.service.UserService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class TicketService {
    private final TicketRepository ticketRepository;
    private final OrderService orderService;
    private final ProductService productService;
    private final UserService userService;

    @Transactional
    public Long saveTicket(TicketDTO.SaveTicket req){
        Ticket ticket = new Ticket(req);
        Ticket savedTicket = ticketRepository.save(ticket);
        return savedTicket.getTicketId();
    }

    public TicketDTO.GetTicket getTicket(Long ticketId){
        Ticket ticket = ticketRepository.findById(ticketId).orElse(null);
        return TicketDTO.GetTicket.from(ticket);
    }

   /* public TicketDTO.DetailResponse getTicketDetail(Long ticketId, Long memberNo,Long OrderNo) {
        Ticket ticket = ticketRepository.findById(ticketId).orElse(null);
        UserProfileRequest.UserResponse user = userService.getProfile(memberNo);
        return TicketDTO.DetailResponse.of(ticket,user,getProdInfo);
    }*/

}
