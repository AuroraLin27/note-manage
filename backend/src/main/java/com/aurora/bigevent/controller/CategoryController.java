package com.aurora.bigevent.controller;

import com.aurora.bigevent.pojo.Category;
import com.aurora.bigevent.pojo.Result;
import com.aurora.bigevent.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/category")
public class CategoryController {
    @Autowired
    private CategoryService categoryService;
    // 新增笔记分类
    @PostMapping
    public Result add(@RequestBody @Validated(Category.Add.class) Category category) {
        categoryService.add(category);
        return Result.success();
    }
    // 获取笔记分类列表
    @GetMapping
    public Result<List<Category>> list() {
        return Result.success(categoryService.list());
    }
    // 获取分类详情
    @GetMapping("/detail")
    public Result<Category> detail(@RequestParam Integer id) {
        return Result.success(categoryService.findById(id));
    }
    // 更新笔记分类
    @PutMapping
    public Result update(@RequestBody @Validated(Category.Update.class) Category category) {
        categoryService.update(category);
        return Result.success();
    }
    // 删除笔记分类
    @DeleteMapping
    public Result delete(@RequestParam Integer id) {
        categoryService.delete(id);
        return Result.success();
    }
}
