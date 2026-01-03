
package com.expensetracker.profile.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

@Getter
@Setter
@ConfigurationProperties(prefix = "storage")
public class StorageProperties {

    private Local local = new Local();
    private S3 s3 = new S3();

    @Getter
    @Setter
    public static class Local {
        private String uploadDir = "uploads"; // relative to project root
    }

    @Getter
    @Setter
    public static class S3 {
        private String bucket;
        private String region;
        private String accessKey;
        private String secretKey;
        private String baseUrl;
    }
}
