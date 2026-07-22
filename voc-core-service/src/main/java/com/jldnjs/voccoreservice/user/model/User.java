package com.jldnjs.voccoreservice.user.model;

import com.jldnjs.voccoreservice.global.config.BaseTimeEntity;
import com.jldnjs.voccoreservice.user.dto.UserProfileRequest;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name="users")
@Getter
@NoArgsConstructor
public class User extends BaseTimeEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long memberNo;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String companyCode;

    @Column(nullable = false)
    private String companyName;

    @Column(nullable = false)
    private String password;

    @Column
    private String role;

    @Column
    private String phone;

    //회원가입용 생성자
    public User(UserProfileRequest.Signup request, String encryptedPassword) {
        this.email = request.email();
        this.name = request.name();
        this.companyCode = request.companyCode();
        this.companyName = request.companyName();
        this.password = encryptedPassword;
        this.role = "User";
        this.phone = request.phone();
    }

    //프로필 수정 메서드
    public void updateProfile(UserProfileRequest.UpdateProfile req, String encryptedPassword) {
        if (req.name() != null && !req.name().isBlank()) {
            this.name = req.name();
        }
        if (req.companyCode() != null && !req.companyCode().isBlank()) {
            this.companyCode = req.companyCode();
        }
        if (req.companyName() != null && !req.companyName().isBlank()) {
            this.companyName = req.companyName();
        }
        if (req.phone() != null && !req.phone().isBlank()) {
            this.phone = req.phone();
        }
        if (req.password() != null && !req.password().isBlank()) {
            this.password = encryptedPassword;
        }
    }

    public void deleteProfile(UserProfileRequest.DeleteProfile req) {
        if(req.memberNo() != null){
            this.memberNo = req.memberNo();
        }
    }
}
