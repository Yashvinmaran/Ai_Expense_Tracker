package com.expensetracker.expense.repository;

import com.expensetracker.expense.model.Expense;
import org.springframework.data.jpa.domain.Specification;
import jakarta.persistence.criteria.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.math.BigDecimal;

public class ExpenseSpecification {

    public static Specification<Expense> filter(Long userId,
                                                LocalDate fromDate, LocalDate toDate,
                                                Long categoryId, Long walletId,
                                                BigDecimal minAmount, BigDecimal maxAmount,
                                                String search) {
        return (root, query, cb) -> {
            Predicate p = cb.equal(root.get("userId"), userId);

            if (fromDate != null) {
                LocalDateTime from = LocalDateTime.of(fromDate, LocalTime.MIN);
                p = cb.and(p, cb.greaterThanOrEqualTo(root.get("expenseDate"), from));
            }
            if (toDate != null) {
                LocalDateTime to = LocalDateTime.of(toDate, LocalTime.MAX);
                p = cb.and(p, cb.lessThanOrEqualTo(root.get("expenseDate"), to));
            }
            if (categoryId != null) {
                p = cb.and(p, cb.equal(root.join("category", JoinType.LEFT).get("id"), categoryId));
            }
            if (walletId != null) {
                p = cb.and(p, cb.equal(root.join("wallet", JoinType.LEFT).get("id"), walletId));
            }
            if (minAmount != null) {
                p = cb.and(p, cb.ge(root.get("amount"), minAmount));
            }
            if (maxAmount != null) {
                p = cb.and(p, cb.le(root.get("amount"), maxAmount));
            }
            if (search != null && !search.isBlank()) {
                String like = "%" + search.toLowerCase() + "%";
                p = cb.and(p, cb.or(
                        cb.like(cb.lower(root.get("title")), like),
                        cb.like(cb.lower(root.get("note")), like)
                ));
            }
            return p;
        };
    }
}
