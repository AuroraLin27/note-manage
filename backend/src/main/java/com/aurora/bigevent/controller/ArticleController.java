package com.aurora.bigevent.controller;

import com.aurora.bigevent.pojo.Article;
import com.aurora.bigevent.pojo.PageBean;
import com.aurora.bigevent.pojo.Result;
import com.aurora.bigevent.service.ArticleService;
import com.aurora.bigevent.utils.JwtUtils;
import io.jsonwebtoken.Claims;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/article")
public class ArticleController {
    @Autowired
    private ArticleService articleService;
    // 获取笔记列表
    @GetMapping("/list")
    public Result list(@RequestHeader(name="Authorization") String token, HttpServletResponse response) {
        try {
            Claims claims = JwtUtils.parseToken(token);
            return Result.success("获取笔记列表成功");
        } catch (Exception e) {
            response.setStatus(401);
            return Result.error("请登录");
        }

    }
    // 新增笔记
    @PostMapping
    public Result add(@RequestBody @Validated Article article) {
        articleService.add(article);
        return Result.success("新增笔记成功");
    }
    // 获取笔记列表（分页）
    @GetMapping
    public Result<PageBean<Article>> list(
            Integer pageNum,
            Integer pageSize,
            @RequestParam(required = false) Integer categoryId,
            @RequestParam(required = false) String state
    ) {
        return Result.success(articleService.list(pageNum, pageSize, categoryId, state));
    }

    // 更新笔记
    @PutMapping
    public Result update(@RequestBody @Validated Article article) {
        articleService.update(article);
        return Result.success("更新笔记成功");
    }
}
