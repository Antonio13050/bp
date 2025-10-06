package com.bp.api.exception;

public class BarberValidationException extends RuntimeException {
    public BarberValidationException(String message) {
        super(message);
    }
}