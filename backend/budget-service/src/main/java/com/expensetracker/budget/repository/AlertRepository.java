package com.expensetracker.budget.repository;

import com.expensetracker.budget.model.Alert;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AlertRepository extends JpaRepository<Alert, Long> {
}
