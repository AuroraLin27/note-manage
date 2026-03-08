package com.aurora.bigevent.controller;

import com.aurora.bigevent.pojo.Result;
import com.aurora.bigevent.utils.TencentCOSUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
public class FileUploadController {
    @Autowired
    private TencentCOSUtil tencentCOSUtil;
    @PostMapping("/upload")
    public Result<String> upload(MultipartFile file) {
        String url = tencentCOSUtil.upLoadFile(file);
        return Result.success(url);
    }
}
