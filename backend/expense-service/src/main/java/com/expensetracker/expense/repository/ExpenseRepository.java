package com.expensetracker.expense.repository;



import com.expensetracker.expense.model.Expense;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ExpenseRepository extends JpaRepository<Expense, Long>, JpaSpecificationExecutor<Expense> {

    Page<Expense> findAllByUserId(Long userId, Pageable pageable);


    @Query("SELECT c.name, SUM(e.amount) FROM Expense e JOIN e.category c " +
            "WHERE e.userId = :userId AND e.expenseDate BETWEEN :start AND :end GROUP BY c.name")
    List<Object[]> sumAmountByCategoryBetween(@Param("userId") Long userId,
                                              @Param("start") LocalDateTime start,
                                              @Param("end") LocalDateTime end);

    @Query("SELECT w.name, SUM(e.amount) FROM Expense e JOIN e.wallet w " +
            "WHERE e.userId = :userId AND e.expenseDate BETWEEN :start AND :end GROUP BY w.name")
    List<Object[]> sumAmountByWalletBetween(@Param("userId") Long userId,
                                            @Param("start") LocalDateTime start,
                                            @Param("end") LocalDateTime end);

    @Query(value = "SELECT e.id, e.title, e.note, e.amount, e.expense_date, c.name as category, w.name as wallet " +
            "FROM expenses e " +
            "LEFT JOIN categories c ON e.category_id = c.id " +
            "LEFT JOIN wallets w ON e.wallet_id = w.id " +
            "WHERE e.user_id = :userId AND e.expense_date BETWEEN :start AND :end",
            nativeQuery = true)
    List<Object[]> exportForUserBetween(@Param("userId") Long userId,
                                        @Param("start") LocalDateTime start,
                                        @Param("end") LocalDateTime end);
}
