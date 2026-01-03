package com.expensetracker.expense.service.impl;

import com.expensetracker.expense.dto.category.CategoryRequest;
import com.expensetracker.expense.dto.category.CategoryResponse;
import com.expensetracker.expense.model.Category;
import com.expensetracker.expense.repository.CategoryRepository;
import com.expensetracker.expense.service.CategoryService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryServiceImpl(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Override
    public CategoryResponse createCategory(CategoryRequest request, Long userId) {
        request.setUserId(userId);
        Category category = toEntity(request, new Category());
        Category saved = categoryRepository.save(category);
        return toDto(saved);
    }

    @Override
    public CategoryResponse updateCategory(Long id, CategoryRequest request, Long userId) {
        Category existing = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));
        if (!existing.getUserId().equals(userId)) throw new RuntimeException("Forbidden");
        
        request.setUserId(userId);
        existing = toEntity(request, existing);
        Category saved = categoryRepository.save(existing);
        return toDto(saved);
    }

    @Override
    public void deleteCategory(Long id, Long userId) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));
        if (!category.getUserId().equals(userId)) throw new RuntimeException("Forbidden");
        categoryRepository.delete(category);
    }

    @Override
    public List<CategoryResponse> getAllCategories(Long userId) {
        return categoryRepository.findAllByUserId(userId).stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    private Category toEntity(CategoryRequest request, Category category) {
        category.setUserId(request.getUserId());
        category.setName(request.getName());
        category.setColor(request.getColor());
        return category;
    }

    private CategoryResponse toDto(Category category) {
        return CategoryResponse.builder()
                .id(category.getId())
                .userId(category.getUserId())
                .name(category.getName())
                .color(category.getColor())
                .build();
    }
}
