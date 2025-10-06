package com.bp.api.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.util.List;

@Entity
public class Appointment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long customerId;

    @NotBlank(message = "Nome do cliente é obrigatório")
    private String customerName;

    @NotBlank(message = "Telefone do cliente é obrigatório")
    private String customerPhone;

    @NotNull
    @ManyToOne
    @JoinColumn(name = "barber_id")
    private Barber barber;

    @NotBlank(message = "Nome do barbeiro é obrigatório")
    private String barberName;

    @ElementCollection
    @CollectionTable(name = "appointment_services", joinColumns = @JoinColumn(name = "appointment_id"))
    @NotEmpty(message = "Lista de serviços não pode ser vazia")
    private List<ServiceItem> services;

    @NotNull
    private LocalDate date;

    @NotBlank(message = "Horário é obrigatório")
    private String time;

    private Integer duration;

    @NotNull(message = "Preço total é obrigatório")
    private Double totalPrice;

    @Enumerated(EnumType.STRING)
    private Status status = Status.SCHEDULED;

    private String notes;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getCustomerId() {
        return customerId;
    }

    public void setCustomerId(Long customerId) {
        this.customerId = customerId;
    }

    public @NotBlank(message = "Nome do cliente é obrigatório") String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(@NotBlank(message = "Nome do cliente é obrigatório") String customerName) {
        this.customerName = customerName;
    }

    public @NotBlank(message = "Telefone do cliente é obrigatório") String getCustomerPhone() {
        return customerPhone;
    }

    public void setCustomerPhone(@NotBlank(message = "Telefone do cliente é obrigatório") String customerPhone) {
        this.customerPhone = customerPhone;
    }

    public @NotNull Barber getBarber() {
        return barber;
    }

    public void setBarber(@NotNull Barber barber) {
        this.barber = barber;
    }

    public @NotBlank(message = "Nome do barbeiro é obrigatório") String getBarberName() {
        return barberName;
    }

    public void setBarberName(@NotBlank(message = "Nome do barbeiro é obrigatório") String barberName) {
        this.barberName = barberName;
    }

    public @NotEmpty(message = "Lista de serviços não pode ser vazia") List<ServiceItem> getServices() {
        return services;
    }

    public void setServices(@NotEmpty(message = "Lista de serviços não pode ser vazia") List<ServiceItem> services) {
        this.services = services;
    }

    public @NotNull LocalDate getDate() {
        return date;
    }

    public void setDate(@NotNull LocalDate date) {
        this.date = date;
    }

    public @NotBlank(message = "Horário é obrigatório") String getTime() {
        return time;
    }

    public void setTime(@NotBlank(message = "Horário é obrigatório") String time) {
        this.time = time;
    }

    public Integer getDuration() {
        return duration;
    }

    public void setDuration(Integer duration) {
        this.duration = duration;
    }

    public @NotNull(message = "Preço total é obrigatório") Double getTotalPrice() {
        return totalPrice;
    }

    public void setTotalPrice(@NotNull(message = "Preço total é obrigatório") Double totalPrice) {
        this.totalPrice = totalPrice;
    }

    public Status getStatus() {
        return status;
    }

    public void setStatus(Status status) {
        this.status = status;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public enum Status {
        SCHEDULED, CONFIRMED, COMPLETED, CANCELLED, NO_SHOW
    }

    @Embeddable
    public static class ServiceItem {
        private Long serviceId;
        private String serviceName;
        private Double price;

        public Long getServiceId() {
            return serviceId;
        }

        public void setServiceId(Long serviceId) {
            this.serviceId = serviceId;
        }

        public String getServiceName() {
            return serviceName;
        }

        public void setServiceName(String serviceName) {
            this.serviceName = serviceName;
        }

        public Double getPrice() {
            return price;
        }

        public void setPrice(Double price) {
            this.price = price;
        }
    }
}
