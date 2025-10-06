package com.bp.api.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
public class Barber {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Nome é obrigatório")
    private String name;

    @NotBlank(message = "Telefone é obrigatório")
    private String phone;

    private String specialty;

    @NotNull
    private Double commissionPercentage = 50.0;

    @NotNull
    private Boolean isActive = true;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public @NotBlank(message = "Nome é obrigatório") String getName() {
        return name;
    }

    public void setName(@NotBlank(message = "Nome é obrigatório") String name) {
        this.name = name;
    }

    public @NotBlank(message = "Telefone é obrigatório") String getPhone() {
        return phone;
    }

    public void setPhone(@NotBlank(message = "Telefone é obrigatório") String phone) {
        this.phone = phone;
    }

    public String getSpecialty() {
        return specialty;
    }

    public void setSpecialty(String specialty) {
        this.specialty = specialty;
    }

    public @NotNull Double getCommissionPercentage() {
        return commissionPercentage;
    }

    public void setCommissionPercentage(@NotNull Double commissionPercentage) {
        this.commissionPercentage = commissionPercentage;
    }

    public @NotNull Boolean getIsActive() {
        return isActive;
    }

    public void setIsActive(@NotNull Boolean active) {
        isActive = active;
    }
}