package com.expensetracker.ai.service;

import com.expensetracker.ai.model.AiLog;
import com.expensetracker.ai.repository.AiLogRepository;
import org.springframework.stereotype.Service;

@Service
public class AiLogService {

    private final AiLogRepository repository;

    public AiLogService(AiLogRepository repository) {
        this.repository = repository;
    }

    public void save(Long userId, String type, String input, String output) {
        AiLog log = new AiLog();
        log.setUserId(userId);
        log.setRequestType(type);
        log.setInputPayload(input);
        log.setOutputPayload(output);
        repository.save(log);
    }
}
