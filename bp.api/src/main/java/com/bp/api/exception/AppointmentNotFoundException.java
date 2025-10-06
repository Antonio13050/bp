package com.bp.api.exception;

public class AppointmentNotFoundException extends RuntimeException {
    public AppointmentNotFoundException(Long id) {
        super("Agendamento com ID " + id + " não encontrado.");
    }
}
