package com.jldnjs.voccoreservice.ticket.service;

import com.jldnjs.voccoreservice.order.dto.OrderDTO;
import com.jldnjs.voccoreservice.order.service.OrderService;
import com.jldnjs.voccoreservice.product.dto.ProductDTO;
import com.jldnjs.voccoreservice.product.service.ProductService;
import com.jldnjs.voccoreservice.ticket.dto.AiServiceDTO;
import com.jldnjs.voccoreservice.ticket.dto.TicketDTO;
import com.jldnjs.voccoreservice.ticket.model.Ticket;
import com.jldnjs.voccoreservice.ticket.repository.TicketRepository;
import com.jldnjs.voccoreservice.user.dto.UserProfileRequest;
import com.jldnjs.voccoreservice.user.service.UserService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class TicketService {
    private final TicketRepository ticketRepository;
    private final OrderService orderService;
    private final ProductService productService;
    private final UserService userService;
    private final AiServiceClient aiServiceClient;

    @Transactional
    public TicketDTO.SaveTicketResponse saveTicket(TicketDTO.SaveTicket req) {
        // 1. 티켓 저장
        Ticket ticket = new Ticket(req);
        Ticket savedTicket = ticketRepository.save(ticket);

        // 2. 주문 / 유저 정보 조회
        OrderDTO.GetOrderInfo order = orderService.getOrderInfo(req.orderNo());
        UserProfileRequest.UserResponse user = userService.getProfile(req.memberNo());

        // 3. 상품 정보 조회
        // Order.productNo는 JSONB(String)로 저장됨 → 첫 번째 상품 ID 파싱
        ProductDTO.GetProdInfo prodInfo = getProductFromOrder(order);

        // 4. AI 서비스 요청 조립
        AiServiceDTO.AiRequest aiRequest = new AiServiceDTO.AiRequest(
                savedTicket.getTicketId(),
                user.name(),
                user.email(),
                user.phone(),
                user.companyCode(),
                user.companyName(),
                order.orderNo(),
                order.createAt().toLocalDate(),
                order.status(),
                order.payMethod(),
                order.totalPrice().intValue(),
                order.discountPrice() != null
                        ? order.discountPrice().intValue()
                        : 0,
                LocalDate.now(),
                parseFirstProductId(order.productNo()),
                prodInfo.categoryCode(),
                prodInfo.price().intValue(),
                prodInfo.productName(),
                prodInfo.brandCode(),
                prodInfo.brandName(),
                prodInfo.color(),
                req.content());

        // 5. AI 서비스 호출 → LLM 분류/답변 응답
        AiServiceDTO.AiResponse aiResponse = aiServiceClient.sendMessage(aiRequest);

        return new TicketDTO.SaveTicketResponse(
                savedTicket.getTicketId(),
                savedTicket.getMemberNo(),
                savedTicket.getOrderNo(),
                savedTicket.getContent(),
                aiResponse.gubun(),
                aiResponse.message()
        );
    }

    public TicketDTO.GetTicket getTicket(Long ticketId) {
        Ticket ticket = ticketRepository.findById(ticketId).orElse(null);
        return TicketDTO.GetTicket.from(ticket);
    }

    private ProductDTO.GetProdInfo getProductFromOrder(OrderDTO.GetOrderInfo order) {
        try {
            Long productId = parseFirstProductId(order.productNo());
            return productService.getProdInfo(productId);
        } catch (Exception e) {
            return new ProductDTO.GetProdInfo("알 수 없음", "", "", "", 0.0, "", "");
        }
    }

    private Long parseFirstProductId(String productNoJson) {
        String raw = productNoJson.trim();
        if (raw.startsWith("{")) {
            int firstQuote = raw.indexOf('"') + 1;
            int secondQuote = raw.indexOf('"', firstQuote);
            return Long.parseLong(raw.substring(firstQuote, secondQuote));
        }
        return Long.parseLong(
                raw.replace("[", "").replace("]", "").split(",")[0].trim());
    }

    /*
     * public TicketDTO.DetailResponse getTicketDetail(Long ticketId, Long memberNo,
     * Long OrderNo) {
     * Ticket ticket = ticketRepository.findById(ticketId).orElse(null);
     * UserProfileRequest.UserResponse user = userService.getProfile(memberNo);
     * return TicketDTO.DetailResponse.of(ticket, user, getProdInfo);
     * }
     */

}
