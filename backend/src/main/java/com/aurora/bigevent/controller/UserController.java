package com.aurora.bigevent.controller;

import com.aurora.bigevent.pojo.Result;
import com.aurora.bigevent.pojo.User;
import com.aurora.bigevent.service.UserService;
import com.aurora.bigevent.utils.JwtUtils;
import com.aurora.bigevent.utils.Md5Util;
import com.aurora.bigevent.utils.ThreadLocalUtil;
import io.jsonwebtoken.Claims;
import jakarta.validation.constraints.Pattern;
import org.hibernate.validator.constraints.URL;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.ValueOperations;
import org.springframework.util.StringUtils;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.TimeUnit;

@Validated
@RestController
@RequestMapping("/user")
public class UserController {
    @Autowired
    private UserService userService;
    @Autowired
    private StringRedisTemplate stringRedisTemplate;

    // 注册
    @PostMapping("/register")
    public Result register(@Pattern(regexp = "^[a-zA-Z0-9_-]{5,16}$") String username, @Pattern(regexp = "^\\S{5,16}$") String password){
        User user = userService.findByUsername(username);
        if (user == null) {
            userService.register(username, password);
            return Result.success();
        } else {
            return Result.error("用户名已存在");
        }
    }
    // 登录
    @PostMapping("/login")
    public Result login(@Pattern(regexp = "^[a-zA-Z0-9_-]{5,16}$") String username, @Pattern(regexp = "^\\S{5,16}$") String password){
        User user = userService.findByUsername(username);
        if (user == null) {
            return Result.error("用户不存在");
        } else {
            if (Md5Util.checkPassword(password, user.getPassword())) {
                Map<String, Object> claims = new HashMap<>();
                claims.put("username", username);
                claims.put("id", user.getId());
                String token = JwtUtils.getToken(claims);
                ValueOperations<String, String> operations = stringRedisTemplate.opsForValue();
                operations.set(token, token, 43200000, TimeUnit.MILLISECONDS);
                return Result.success(token);
            } else {
                return Result.error("密码错误");
            }
        }
    }
    // 获取用户信息
    @GetMapping("/userInfo")
    public Result userInfo() {
        Claims claims = ThreadLocalUtil.get();
        String username = claims.get("username").toString();
        User user = userService.findByUsername(username);
        return Result.success(user);
    }
    // 更新用户基本信息
    @PutMapping("/update")
    public Result update(@RequestBody @Validated User user) {
        userService.update(user);
        return Result.success();
    }
    // 更新用户头像
    @PatchMapping("/updateAvatar")
    public Result updateAvatar(@RequestParam @URL String avatarUrl) {
        userService.updateAvatar(avatarUrl);
        return Result.success();
    }
    // 更新密码
    @PatchMapping("/updatePwd")
    public Result updatePwd(@RequestBody Map<String, String> params, @RequestHeader("Authorization") String token) {
        // 校验参数
        String oldPwd = params.get("old_pwd");
        String newPwd = params.get("new_pwd");
        String rePwd = params.get("re_pwd");
        if (!StringUtils.hasLength(oldPwd) || !StringUtils.hasLength(newPwd) || !StringUtils.hasLength(rePwd)) {
            return Result.error("缺少参数");
        }
        Claims claims = ThreadLocalUtil.get();
        String username = claims.get("username").toString();
        User user = userService.findByUsername(username);
        if (!user.getPassword().equals(Md5Util.getMD5String(oldPwd))) {
            return Result.error("旧密码错误");
        }
        if (!newPwd.equals(rePwd)) {
            return Result.error("两次密码不一致");
        }
        // 调用service
        userService.updatePwd(newPwd);
        ValueOperations<String, String> operations = stringRedisTemplate.opsForValue();
        operations.getOperations().delete(token);
        return Result.success();
    }
}
