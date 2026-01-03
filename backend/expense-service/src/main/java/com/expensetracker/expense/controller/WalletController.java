package com.expensetracker.expense.controller;

import com.expensetracker.expense.dto.wallet.WalletRequest;
import com.expensetracker.expense.dto.wallet.WalletResponse;
import com.expensetracker.expense.service.WalletService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/wallets")
public class WalletController {

    private final WalletService walletService;
    public WalletController(WalletService walletService) {
        this.walletService = walletService;
    }

    @PostMapping
    public ResponseEntity<WalletResponse> createWallet(
            @RequestBody WalletRequest request,
            @RequestHeader("X-USER-ID") Long userId
    ) {
        return ResponseEntity.ok(walletService.createWallet(request, userId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<WalletResponse> updateWallet(
            @PathVariable Long id,
            @RequestBody WalletRequest request,
            @RequestHeader("X-USER-ID") Long userId
    ) {
        return ResponseEntity.ok(walletService.updateWallet(id, request, userId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteWallet(
            @PathVariable Long id,
            @RequestHeader("X-USER-ID") Long userId
    ) {
        walletService.deleteWallet(id, userId);
        return ResponseEntity.ok("Wallet deleted successfully.");
    }

    @GetMapping
    public ResponseEntity<List<WalletResponse>> getAll(
            @RequestHeader("X-USER-ID") Long userId
    ) {
        return ResponseEntity.ok(walletService.getAllWallets(userId));
    }
}
