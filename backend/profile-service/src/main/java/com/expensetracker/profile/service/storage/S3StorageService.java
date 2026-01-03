package com.expensetracker.profile.service.storage;

import com.expensetracker.profile.exception.StorageException;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import com.expensetracker.profile.config.StorageProperties;

import java.io.IOException;


@Service
@EnableConfigurationProperties(StorageProperties.class)
public class S3StorageService implements StorageService {

    private final StorageProperties props;

    public S3StorageService(StorageProperties props) {
        this.props = props;

    }

    @Override
    public String store(MultipartFile file, Long userId) {
        try {
            String key = "profiles/" + userId + "/" + System.currentTimeMillis() + "-" + file.getOriginalFilename();
            // upload to S3, set public read or presigned URL
            // e.g. s3Client.putObject(PutObjectRequest.builder().bucket(props.getS3().getBucket())...);
            // return the public URL
            return props.getS3().getBaseUrl() + "/" + key; // placeholder
        } catch (Exception e) {
            throw new StorageException("Failed to upload to S3", e);
        }
    }
}
