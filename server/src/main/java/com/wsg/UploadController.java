package com.wsg;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;
import java.util.UUID;

// 封面截图上传：保存到上传目录，返回可访问的 /uploads 地址
@RestController
public class UploadController {

    @Value("${wsg.upload-dir:./uploads}")
    private String uploadDir;

    @PostMapping("/api/admin/upload")
    public Map<String, String> upload(@RequestParam("file") MultipartFile file) throws IOException {
        if (file.isEmpty()) throw new IllegalArgumentException("文件为空");
        String ct = file.getContentType();
        if (ct == null || !ct.startsWith("image/")) throw new IllegalArgumentException("仅支持图片文件");
        if (file.getSize() > 10 * 1024 * 1024) throw new IllegalArgumentException("图片不能超过 10MB");

        // 扩展名白名单（不含 svg，避免脚本注入）
        String orig = file.getOriginalFilename();
        String ext = (orig != null && orig.contains(".")) ? orig.substring(orig.lastIndexOf('.')).toLowerCase() : ".png";
        if (!ext.matches("\\.(png|jpe?g|gif|webp|avif)")) ext = ".png";

        Path dir = Path.of(uploadDir);
        Files.createDirectories(dir);
        String name = UUID.randomUUID().toString().replace("-", "") + ext;
        file.transferTo(dir.resolve(name).toAbsolutePath().toFile());
        return Map.of("url", "/uploads/" + name);
    }
}
