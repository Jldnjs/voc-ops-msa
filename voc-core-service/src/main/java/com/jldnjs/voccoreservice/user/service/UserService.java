package com.jldnjs.voccoreservice.user.service;

import com.jldnjs.voccoreservice.user.dto.UserProfileRequest;
import com.jldnjs.voccoreservice.user.model.User;
import com.jldnjs.voccoreservice.user.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public void signUp(UserProfileRequest.Signup req){
        String cryptoPassword = passwordEncoder.encode(req.password());

        User user = new User(req, cryptoPassword);
        userRepository.save(user);
    }

    @Transactional
    public UserProfileRequest.UserResponse login(UserProfileRequest.Login req){
        User user = userRepository.findByEmail(req.email()).
                orElseThrow(() -> new IllegalArgumentException("이메일 또는 비밀번호가 잘못되었습니다."));

        if (passwordEncoder.matches(req.password(), user.getPassword())) {
            throw new IllegalArgumentException("이메일 또는 비밀번호가 잘못되었습니다.");
        }

        return UserProfileRequest.UserResponse.from(user);
    }

    @Transactional
    public void updateProfile(UserProfileRequest.UpdateProfile req, Long memberNo){
        User user = userRepository.findById(memberNo)
                .orElseThrow(()-> new IllegalArgumentException("존재하지 않는 회원입니다."));

        String encryptedPassword = null;
        if(req.password() != null && !req.password().isBlank()){
            encryptedPassword = passwordEncoder.encode(req.password());
        }

        user.updateProfile(req, encryptedPassword);
    }

    public UserProfileRequest.UserResponse getProfile(Long memberNo){
        User user = userRepository.findById(memberNo).orElseThrow(() -> new IllegalArgumentException("존재하지 않는 회원입니다."));
        return UserProfileRequest.UserResponse.from(user);
    }



}
