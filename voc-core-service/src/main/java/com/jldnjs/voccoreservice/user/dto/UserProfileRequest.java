package com.jldnjs.voccoreservice.user.dto;

import com.jldnjs.voccoreservice.user.model.User;

import java.io.Serializable;

public class UserProfileRequest {

    public record Signup(
            String email,
            String name,
            String companyCode,
            String companyName,
            String password,
            String role,
            String phone
    ){}

    public record Login(
            String email,
            String password
    ){}

    public record UpdateProfile(
            String name,
            String companyCode,
            String companyName,
            String password,
            String phone
    ){}

    public record DeleteProfile(
            Long memberNo
    ){}

    public record UserResponse(
            Long memberNo,
            String email,
            String name,
            String companyCode,
            String companyName,
            String role,
            String phone
    ){
        public static UserResponse from(User user){
            return new UserResponse(
                    user.getMemberNo(),
                    user.getEmail(),
                    user.getName(),
                    user.getCompanyCode(),
                    user.getCompanyName(),
                    user.getRole(),
                    user.getPhone()
            );
        }
    }
}
