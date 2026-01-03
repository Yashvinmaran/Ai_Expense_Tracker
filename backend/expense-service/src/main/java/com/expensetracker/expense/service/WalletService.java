package com.expensetracker.expense.service;

import com.expensetracker.expense.dto.wallet.WalletRequest;
import com.expensetracker.expense.dto.wallet.WalletResponse;
import java.util.List;

public interface WalletService {
    WalletResponse createWallet(WalletRequest request, Long userId);
    WalletResponse updateWallet(Long id, WalletRequest request, Long userId);
    void deleteWallet(Long id, Long userId);
    List<WalletResponse> getAllWallets(Long userId);
}
