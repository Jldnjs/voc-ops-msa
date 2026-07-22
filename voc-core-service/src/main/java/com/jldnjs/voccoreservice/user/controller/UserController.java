package com.jldnjs.voccoreservice.user.controller;

import com.jldnjs.voccoreservice.user.dto.UserProfileRequest;
import com.jldnjs.voccoreservice.user.model.User;
import com.jldnjs.voccoreservice.user.service.UserService;
import jakarta.servlet.http.HttpSession;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @PostMapping("/signup")
    public void signUp(@RequestBody UserProfileRequest.Signup req) {
        System.out.println("req::"+req);
        userService.signUp(req);
    }

    @PostMapping("/login")
    public ResponseEntity<UserProfileRequest.UserResponse> login(@RequestBody UserProfileRequest.Login req,
                                                                 HttpSession session){
        UserProfileRequest.UserResponse loginUser = userService.login(req);
        session.setAttribute("LOGIN_USER", loginUser);
        return ResponseEntity.ok(loginUser);
    }

    @PatchMapping("/update/profile")
    public void updateProfile(@RequestBody UserProfileRequest.UpdateProfile req, @RequestAttribute Long memberNo){
        userService.updateProfile(req,memberNo);

    }

    @GetMapping("/getInfo")
    public ResponseEntity<UserProfileRequest.UserResponse> getInfo(@RequestAttribute Long memberNo){
        return ResponseEntity.ok(userService.getProfile(memberNo));
    }

    @GetMapping("/isLogin")
    public ResponseEntity<UserProfileRequest.UserResponse> getMyInfo(HttpSession session){
        UserProfileRequest.UserResponse loginUser = (UserProfileRequest.UserResponse) session.getAttribute("LOGIN_USER");
        if(loginUser == null){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        return ResponseEntity.ok(loginUser);
    }

}
