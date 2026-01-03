package com.expensetracker.analytics.repository;

import com.expensetracker.analytics.model.AnalyticsData;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AnalyticsRepository extends JpaRepository<AnalyticsData, Long> {
    
    Optional<AnalyticsData> findByUserIdAndDateRecorded(Long userId, LocalDate date);
    
    @Query("SELECT a FROM AnalyticsData a WHERE a.userId = :userId AND a.dateRecorded BETWEEN :startDate AND :endDate ORDER BY a.dateRecorded")
    List<AnalyticsData> findByUserIdAndDateRange(
            @Param("userId") Long userId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate);
    
    @Query("SELECT SUM(a.totalExpense) FROM AnalyticsData a WHERE a.userId = :userId AND a.dateRecorded BETWEEN :startDate AND :endDate")
    Double getTotalExpensesByUserAndDateRange(
            @Param("userId") Long userId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate);
    
    @Query("SELECT a FROM AnalyticsData a WHERE a.userId = :userId ORDER BY a.dateRecorded DESC")
    List<AnalyticsData> findLatestByUserId(@Param("userId") Long userId);
}
