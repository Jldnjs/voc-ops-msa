package com.jldnjs.voccoreservice.ticket.model;

import com.jldnjs.voccoreservice.global.config.BaseTimeEntity;
import com.jldnjs.voccoreservice.ticket.dto.TicketDTO;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name="ticket")
@Getter
@NoArgsConstructor
public class Ticket extends BaseTimeEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long ticketId;

    @Column(nullable = false)
    private Long memberNo;

    @Column(nullable = false)
    private Long orderNo;

    @Column(nullable = false, length = 20)
    private String status;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    public Ticket(TicketDTO.SaveTicket req){
        this.memberNo = req.memberNo();
        this.orderNo = req.orderNo();
        this.status = req.status();
        this.content = req.content();
    }

    public void updateTicket(TicketDTO.SaveTicket req){
        this.memberNo = req.memberNo();
    }

}
