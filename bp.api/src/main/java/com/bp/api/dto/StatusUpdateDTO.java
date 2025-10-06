package com.bp.api.dto;

import jakarta.validation.constraints.NotBlank;

public class StatusUpdateDTO {
    @NotBlank(message = "Status é obrigatório")
    private String status;

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}

