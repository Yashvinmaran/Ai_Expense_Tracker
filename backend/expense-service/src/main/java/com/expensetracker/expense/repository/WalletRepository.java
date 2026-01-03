package com.expensetracker.expense.repository;

import com.expensetracker.expense.model.Wallet;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface WalletRepository extends JpaRepository<Wallet, Long> {
    List<Wallet> findAllByUserId(Long userId);
    Optional<Wallet> findByUserIdAndName(Long userId, String name);
}
