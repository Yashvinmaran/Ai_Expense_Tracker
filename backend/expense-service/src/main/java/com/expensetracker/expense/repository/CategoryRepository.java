package com.expensetracker.expense.repository;

import com.expensetracker.expense.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    List<Category> findAllByUserId(Long userId);
    Optional<Category> findByUserIdAndName(Long userId, String name);
}
