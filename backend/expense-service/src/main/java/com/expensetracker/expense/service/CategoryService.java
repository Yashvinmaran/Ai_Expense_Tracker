package com.expensetracker.expense.service;

import com.expensetracker.expense.dto.category.CategoryRequest;
import com.expensetracker.expense.dto.category.CategoryResponse;
import java.util.List;

public interface CategoryService {
    CategoryResponse createCategory(CategoryRequest request, Long userId);
    CategoryResponse updateCategory(Long id, CategoryRequest request, Long userId);
    void deleteCategory(Long id, Long userId);
    List<CategoryResponse> getAllCategories(Long userId);
}
