package com.expensetracker.profile.service.storage;


import com.expensetracker.profile.exception.StorageException;
import com.expensetracker.profile.util.FileNameUtil;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Primary;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;
import com.expensetracker.profile.config.StorageProperties;

import java.io.IOException;
import java.nio.file.*;

@Service
@Primary
@EnableConfigurationProperties(StorageProperties.class)
public class LocalStorageService implements StorageService {

    private final Path rootLocation;

    public LocalStorageService(StorageProperties props) {
        this.rootLocation = Paths.get(props.getLocal().getUploadDir()).toAbsolutePath().normalize();
        try {
            Files.createDirectories(rootLocation);
        } catch (IOException e) {
            throw new StorageException("Could not create upload dir", e);
        }
    }

    @Override
    public String store(MultipartFile file, Long userId) {
        String original = StringUtils.cleanPath(file.getOriginalFilename());
        String ext = FileNameUtil.getExtension(original);
        String filename = "profile-" + userId + "-" + System.currentTimeMillis() + (ext.isBlank() ? "" : "." + ext);
        try {
            if (original.contains("..")) {
                throw new StorageException("Invalid path sequence " + original);
            }
            Path destination = this.rootLocation.resolve(filename);
            Files.copy(file.getInputStream(), destination, StandardCopyOption.REPLACE_EXISTING);
            // return a relative URL (application should serve files via static resource mapping) or absolute path
            return "/uploads/" + filename;
        } catch (IOException ex) {
            throw new StorageException("Failed to store file " + filename, ex);
        }
    }
}
