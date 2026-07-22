package com.jldnjs.voccoreservice.ticket.model;

import com.jldnjs.voccoreservice.global.config.BaseTimeEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name="ticket_message")
@Getter
@NoArgsConstructor
public class TicketMessage extends BaseTimeEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long messageId;

    @Column
    private Long ticketId;

    @Column(nullable = false, length = 20)
    private String gubun;

    @Column(nullable = false,columnDefinition = "TEXT")
    private String message;

}
