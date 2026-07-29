package com.jldnjs.voccoreservice.ticket.controller;

import com.jldnjs.voccoreservice.ticket.dto.TicketDTO;
import com.jldnjs.voccoreservice.ticket.service.TicketService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/ticket")
@RequiredArgsConstructor
public class TicketController {
    private final TicketService ticketService;

    @PostMapping("/saveTicket")
    public ResponseEntity<TicketDTO.GetTicket> saveTicket(@RequestBody TicketDTO.SaveTicket req){
        Long ticketId = ticketService.saveTicket(req);
        TicketDTO.GetTicket ticketInfo = ticketService.getTicket(ticketId);
        return ResponseEntity.ok(ticketInfo);
    }


}
