package com.jldnjs.voccoreservice.ticket.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.time.LocalDate;

public class AiServiceDTO {
    public record AiRequest(
            @JsonProperty("ticket_id")     Long ticketId,
            @JsonProperty("name")          String name,
            @JsonProperty("email")         String email,
            @JsonProperty("phone")         String phone,
            @JsonProperty("company_code")  String companyCode,
            @JsonProperty("company_name")  String companyName,
            @JsonProperty("order_no")      Long orderNo,
            @JsonProperty("order_date") LocalDate orderDate,
            @JsonProperty("order_status")  String orderStatus,
            @JsonProperty("pay_method")    String payMethod,
            @JsonProperty("total_price")   int totalPrice,
            @JsonProperty("discount_price") int discountPrice,
            @JsonProperty("ticket_date")   LocalDate ticketDate,
            @JsonProperty("product_no")    Long productNo,
            @JsonProperty("category_code") String categoryCode,
            @JsonProperty("price")         int price,
            @JsonProperty("product_name")  String productName,
            @JsonProperty("brand_code")    String brandCode,
            @JsonProperty("brand_name")    String brandName,
            @JsonProperty("color")         String color,
            @JsonProperty("content")       String content
    ) {}
    // FastAPI SendMessageResponse 응답
    public record AiResponse(
            @JsonProperty("ticket_id") Long ticketId,
            @JsonProperty("gubun")     String gubun,    // 환불/교환/배송/기타
            @JsonProperty("message")   String message   // LLM 답변
    ) {}
}
