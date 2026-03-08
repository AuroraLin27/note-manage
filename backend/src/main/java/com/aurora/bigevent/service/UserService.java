package com.aurora.bigevent.service;

import com.aurora.bigevent.pojo.User;

public interface UserService {
    public User findByUsername(String username);

    public void register(String username, String password);

    public void update(User user);

    public void updateAvatar(String avatarUrl);

    public void updatePwd(String newPwd);
}
