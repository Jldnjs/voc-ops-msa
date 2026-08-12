package com.jldnjs.voccoreservice.ticket.dto;

import com.jldnjs.voccoreservice.product.dto.ProductDTO;
import com.jldnjs.voccoreservice.product.model.Product;
import com.jldnjs.voccoreservice.ticket.model.Ticket;
import com.jldnjs.voccoreservice.user.dto.UserProfileRequest;
import com.jldnjs.voccoreservice.user.model.User;

public class TicketDTO {
    public record SaveTicket(
            Long memberNo,
            Long orderNo,
            String status,
            String content
    ){}

    // 티켓 저장 후 AI 응답을 포함한 최종 응답
    public record SaveTicketResponse(
            Long ticketId,
            Long memberNo,
            Long orderNo,
            String content,
            String gubun,    // AI 분류: 환불 / 교환 / 배송 / 기타
            String message   // LLM 생성 답변
    ){}

    public record UpdateTicket(
            String status
    ){}

    public record GetTicket(
            Long ticketId,
            Long memberNo,
            Long orderNo,
            String status,
            String content
    ){
        public static GetTicket from(Ticket ticket){
            return new GetTicket(
                    ticket.getTicketId(),
                    ticket.getMemberNo(),
                    ticket.getOrderNo(),
                    ticket.getStatus(),
                    ticket.getContent()
            );
        }
    }

    public record DetailResponse(
            GetTicket ticket,
            UserProfileRequest.UserResponse user,
            ProductDTO.GetProdInfo product

    ){
        public record UserInfo(
                Long memberNo,
                String name,
                String email
        ){}
        public record ProductInfo(
                Long productNo,
                String productName,
                Double price
        ){}

        public static DetailResponse of(
                Ticket ticket,
                UserProfileRequest.UserResponse user,
                ProductDTO.GetProdInfo product
        ){
            return new DetailResponse(
                    GetTicket.from(ticket),
                    user,
                    product
            );
        }
    }

}
