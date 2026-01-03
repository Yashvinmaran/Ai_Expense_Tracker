
package com.expensetracker.profile.service.storage;

import org.springframework.web.multipart.MultipartFile;

public interface StorageService {
    /**
     * Stores file and returns a public accessible URL or path.
     */
    String store(MultipartFile file, Long userId);
}
