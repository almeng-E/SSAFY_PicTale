package com.pictale.common.image.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

import java.util.List;

@Getter
@Setter
@Component
@ConfigurationProperties(prefix = "image")
public class ImageProperties {
    private String basePath;
    private String baseUrl;
    private List<String> allowedExtensions;
    private long maxSize;
}
