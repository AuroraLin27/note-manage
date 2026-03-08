package com.aurora.bigevent.service.impl;

import com.aurora.bigevent.mapper.CategoryMapper;
import com.aurora.bigevent.pojo.Category;
import com.aurora.bigevent.service.CategoryService;
import com.aurora.bigevent.utils.ThreadLocalUtil;
import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CategoryServiceImpl implements CategoryService {
    @Autowired
    private CategoryMapper categoryMapper;
    @Override
    public void add(Category category) {
        category.setCreateTime(LocalDateTime.now());
        category.setUpdateTime(LocalDateTime.now());
        Claims claims = ThreadLocalUtil.get();
        category.setCreateUser((Integer) claims.get("id"));
        categoryMapper.add(category);
    }

    @Override
    public List<Category> list() {
        Claims claims = ThreadLocalUtil.get();
        Integer id = (Integer) claims.get("id");
        return categoryMapper.list(id);
    }

    @Override
    public Category findById(Integer id) {
        return categoryMapper.findById(id);
    }

    @Override
    public void update(Category category) {
        category.setUpdateTime(LocalDateTime.now());
        categoryMapper.update(category);
    }

    @Override
    public void delete(Integer id) {
        categoryMapper.delete(id);
    }
}
