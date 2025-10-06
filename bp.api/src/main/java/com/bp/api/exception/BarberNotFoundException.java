package com.bp.api.exception;

public class BarberNotFoundException extends RuntimeException {
    public BarberNotFoundException(Long id) {
        super("Barbeiro com ID " + id + " não encontrado.");
    }
}