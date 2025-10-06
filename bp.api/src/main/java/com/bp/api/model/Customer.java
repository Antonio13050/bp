package com.bp.api.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDate;

@Entity
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Nome é obrigatório")
    private String name;

    @NotBlank(message = "Telefone é obrigatório")
    private String phone;

    private String email;

    private LocalDate birthDate;

    private String notes;

    @ManyToOne
    @JoinColumn(name = "preferred_barber_id")
    private Barber preferredBarber;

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

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public LocalDate getBirthDate() {
        return birthDate;
    }

    public void setBirthDate(LocalDate birthDate) {
        this.birthDate = birthDate;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public Barber getPreferredBarber() {
        return preferredBarber;
    }

    public void setPreferredBarber(Barber preferredBarber) {
        this.preferredBarber = preferredBarber;
    }
}
