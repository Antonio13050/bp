package com.bp.api.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "services")
public class Service {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Nome é obrigatório")
    private String name;

    private String description;

    @NotNull(message = "Preço é obrigatório")
    private Double price;

    @NotNull(message = "Duração é obrigatória")
    private Integer duration;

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

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public @NotNull(message = "Preço é obrigatório") Double getPrice() {
        return price;
    }

    public void setPrice(@NotNull(message = "Preço é obrigatório") Double price) {
        this.price = price;
    }

    public @NotNull(message = "Duração é obrigatória") Integer getDuration() {
        return duration;
    }

    public void setDuration(@NotNull(message = "Duração é obrigatória") Integer duration) {
        this.duration = duration;
    }

    public @NotNull Boolean getIsActive() {
        return isActive;
    }

    public void setIsActive(@NotNull Boolean active) {
        isActive = active;
    }
}
