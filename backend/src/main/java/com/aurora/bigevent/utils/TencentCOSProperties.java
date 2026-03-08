package com.aurora.bigevent.utils;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Data
@Component
@ConfigurationProperties(prefix = "tencent.cos")
public class TencentCOSProperties {
    private String secretId;
    private String secretKey;
    private String rootSrc;
    private String bucketAddr;
    private String bucketName;
}
