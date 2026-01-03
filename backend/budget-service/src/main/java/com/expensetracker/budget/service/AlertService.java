package com.expensetracker.budget.service;

import com.expensetracker.budget.dto.AlertResponse;
import com.expensetracker.budget.model.Alert;
import com.expensetracker.budget.repository.AlertRepository;
import org.springframework.stereotype.Service;

@Service
public class AlertService {

    private final AlertRepository repository;

    public AlertService(AlertRepository repository) {
        this.repository = repository;
    }

    public AlertResponse saveAlert(Alert alert) {
        repository.save(alert);
        AlertResponse response = new AlertResponse();
        response.setLevel(alert.getLevel().name());
        response.setMessage(alert.getMessage());
        return response;
    }
}
