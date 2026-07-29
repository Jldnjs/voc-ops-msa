package com.jldnjs.voccoreservice.product.dto;

import com.jldnjs.voccoreservice.product.model.Product;

public class ProductDTO
{
    public record SaveProduct(
            String productName,
            String categoryCode,
            String brandCode,
            String brandName,
            Double price,
            String color,
            String productCode
    ){}

    public record GetProdInfo(
            String productName,
            String categoryCode,
            String brandCode,
            String brandName,
            Double price,
            String color,
            String productCode
    ){
        public static GetProdInfo from(Product product){
            return new GetProdInfo(
                    product.getProductName(),
                    product.getCategoryCode(),
                    product.getBrandCode(),
                    product.getBrandName(),
                    product.getPrice(),
                    product.getColor(),
                    product.getProductCode()
            );
        }
    }

}
