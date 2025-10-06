package com.bp.api.exception;

public class ServiceNotFoundException extends RuntimeException {
    public ServiceNotFoundException(Long id) {
        super("Serviço com ID " + id + " não encontrado.");
    }
}
