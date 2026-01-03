package com.expensetracker.ai.model;

public class Tip {

    private String message;
    private String emoji;
    private String priority; 

    public Tip(String message, String emoji, String priority) {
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
