package com.expensetracker.expense.controller;

import com.expensetracker.expense.dto.category.CategoryRequest;
import com.expensetracker.expense.dto.category.CategoryResponse;
import com.expensetracker.expense.service.CategoryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    private final CategoryService categoryService;
    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    @PostMapping
    public ResponseEntity<CategoryResponse> createCategory(
            @RequestBody CategoryRequest request,
            @RequestHeader("X-USER-ID") Long userId
    ) {
        return ResponseEntity.ok(categoryService.createCategory(request, userId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CategoryResponse> updateCategory(
            @PathVariable Long id,
            @RequestBody CategoryRequest request,
            @RequestHeader("X-USER-ID") Long userId
    ) {
        return ResponseEntity.ok(categoryService.updateCategory(id, request, userId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCategory(
            @PathVariable Long id,
            @RequestHeader("X-USER-ID") Long userId
    ) {
        categoryService.deleteCategory(id, userId);
        return ResponseEntity.ok("Category deleted successfully.");
    }

    @GetMapping
    public ResponseEntity<List<CategoryResponse>> getAll(
            @RequestHeader("X-USER-ID") Long userId
    ) {
        return ResponseEntity.ok(categoryService.getAllCategories(userId));
    }
}
