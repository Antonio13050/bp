package com.bp.api.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.util.List;

@Entity
public class Transaction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long appointmentId;

    @NotNull
    @ManyToOne
    @JoinColumn(name = "barber_id")
    private Barber barber;

    @NotBlank(message = "Nome do barbeiro é obrigatório")
    private String barberName;

    private Long customerId;

    @NotBlank(message = "Nome do cliente é obrigatório")
    private String customerName;

    @ElementCollection
    @CollectionTable(name = "transaction_services", joinColumns = @JoinColumn(name = "transaction_id"))
    @NotEmpty(message = "Lista de serviços não pode ser vazia")
    private List<ServiceItem> services;

    @NotNull(message = "Valor total é obrigatório")
    private Double totalAmount;

    @NotNull(message = "Valor do barbeiro é obrigatório")
    private Double barberAmount;

    @NotNull(message = "Valor da barbearia é obrigatório")
    private Double shopAmount;

    @Enumerated(EnumType.STRING)
    @NotNull(message = "Método de pagamento é obrigatório")
    private PaymentMethod paymentMethod;

    @NotNull
    private LocalDate date;

    @NotNull
    private Boolean isWalkIn = false;

    private String notes;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getAppointmentId() {
        return appointmentId;
    }

    public void setAppointmentId(Long appointmentId) {
        this.appointmentId = appointmentId;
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

    public @NotEmpty(message = "Lista de serviços não pode ser vazia") List<ServiceItem> getServices() {
        return services;
    }

    public void setServices(@NotEmpty(message = "Lista de serviços não pode ser vazia") List<ServiceItem> services) {
        this.services = services;
    }

    public @NotNull(message = "Valor total é obrigatório") Double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(@NotNull(message = "Valor total é obrigatório") Double totalAmount) {
        this.totalAmount = totalAmount;
    }

    public @NotNull(message = "Valor do barbeiro é obrigatório") Double getBarberAmount() {
        return barberAmount;
    }

    public void setBarberAmount(@NotNull(message = "Valor do barbeiro é obrigatório") Double barberAmount) {
        this.barberAmount = barberAmount;
    }

    public @NotNull(message = "Valor da barbearia é obrigatório") Double getShopAmount() {
        return shopAmount;
    }

    public void setShopAmount(@NotNull(message = "Valor da barbearia é obrigatório") Double shopAmount) {
        this.shopAmount = shopAmount;
    }

    public @NotNull(message = "Método de pagamento é obrigatório") PaymentMethod getPaymentMethod() {
        return paymentMethod;
    }

    public void setPaymentMethod(@NotNull(message = "Método de pagamento é obrigatório") PaymentMethod paymentMethod) {
        this.paymentMethod = paymentMethod;
    }

    public @NotNull LocalDate getDate() {
        return date;
    }

    public void setDate(@NotNull LocalDate date) {
        this.date = date;
    }

    public @NotNull Boolean getIsWalkIn() {
        return isWalkIn;
    }

    public void setIsWalkIn(@NotNull Boolean walkIn) {
        isWalkIn = walkIn;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public enum PaymentMethod {
        CASH, DEBIT, CREDIT, PIX
    }

    @Embeddable
    public static class ServiceItem {
        private String serviceName;
        private Double price;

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