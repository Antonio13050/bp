package com.bp.api.exception;

public class CustomerNotFoundException extends RuntimeException {
    public CustomerNotFoundException(Long id) {
        super("Cliente com ID " + id + " não encontrado.");
    }
}
