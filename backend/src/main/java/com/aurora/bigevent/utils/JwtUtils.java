package com.aurora.bigevent.utils;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

import javax.crypto.SecretKey;
import java.util.Date;
import java.util.Map;

public class JwtUtils {
    private static String secret = "my-aurora-java-big-event-java-study-lin";
    private static Long expire = 43200000L;
    private static SecretKey key = Keys.hmacShaKeyFor(secret.getBytes());

    /**
     * 生成JWT令牌
     * @param claims JWT第二部分负载 payload 中存储的内容
     * @return
     */
    public static String getToken(Map<String, Object> claims){
        String jwt = Jwts.builder()
                .claims(claims) // 添加载荷
                .signWith(key)
                .expiration(new Date(System.currentTimeMillis() + expire))
                .compact();
        return jwt;
    }

    /**
     * 解析JWT令牌
     * @param jwt JWT令牌
     * @return JWT第二部分负载 payload 中存储的内容
     */
    public static Claims parseToken(String jwt){
        Claims claims = Jwts.parser()
                .verifyWith(key)
                .build()
                .parseClaimsJws(jwt)
                .getPayload();
        return claims;
    }
}
