
package com.expensetracker.ai.dto;

import java.util.List;

public class TipsResponse {

    private List<TipItem> tips;

    public TipsResponse(List<TipItem> tips) {
        this.tips = tips;
    }

    public List<TipItem> getTips() {
        return tips;
    }

    public static class TipItem {
        private String message;
        private String emoji;
        private String priority;

        public TipItem(String message, String emoji, String priority) {
            this.message = message;
            this.emoji = emoji;
            this.priority = priority;
        }

        public String getMessage() {
            return message;
        }

        public String getEmoji() {
            return emoji;
        }

        public String getPriority() {
            return priority;
        }
    }
}
