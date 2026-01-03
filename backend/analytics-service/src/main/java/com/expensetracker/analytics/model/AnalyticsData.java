package com.expensetracker.analytics.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity
@Table(name = "analytics_data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnalyticsData {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "user_id", nullable = false)
    private Long userId;
    
    @Column(name = "date_recorded", nullable = false)
    private LocalDate dateRecorded;
    
    @Column(name = "total_expense")
    private Double totalExpense;
    
    @Column(name = "category_breakdown", columnDefinition = "JSON")
    private String categoryBreakdown;
    
    @Column(name = "spending_trend", columnDefinition = "JSON")
    private String spendingTrend;
    
    @Column(name = "created_at")
    private java.time.LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    private java.time.LocalDateTime updatedAt;
}
