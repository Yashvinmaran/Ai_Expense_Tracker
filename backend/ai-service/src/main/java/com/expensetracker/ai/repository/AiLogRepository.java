package com.expensetracker.ai.repository;

import com.expensetracker.ai.model.AiLog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AiLogRepository extends JpaRepository<AiLog, Long> {
}
