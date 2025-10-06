package com.bp.api.service;

import com.bp.api.dto.TransactionDTO;
import com.bp.api.exception.BarberNotFoundException;
import com.bp.api.exception.TransactionNotFoundException;
import com.bp.api.exception.TransactionValidationException;
import com.bp.api.model.Barber;
import com.bp.api.model.Transaction;
import com.bp.api.repository.BarberRepository;
import com.bp.api.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private BarberRepository barberRepository;

    @Transactional
    public TransactionDTO createTransaction(TransactionDTO transactionDTO) {
        validateTransactionDTO(transactionDTO);
        Transaction transaction = convertToEntity(transactionDTO);
        transaction = transactionRepository.save(transaction);
        return convertToDTO(transaction);
    }

    public List<TransactionDTO> getAllTransactions() {
        return transactionRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public TransactionDTO getTransactionById(Long id) {
        return transactionRepository.findById(id)
                .map(this::convertToDTO)
                .orElseThrow(() -> new TransactionNotFoundException(id));
    }

    @Transactional
    public TransactionDTO updateTransaction(Long id, TransactionDTO transactionDTO) {
        validateTransactionDTO(transactionDTO);
        Transaction transaction = transactionRepository.findById(id)
                .orElseThrow(() -> new TransactionNotFoundException(id));
        transaction.setAppointmentId(transactionDTO.getAppointmentId());
        Barber barber = barberRepository.findById(transactionDTO.getBarberId())
                .orElseThrow(() -> new BarberNotFoundException(transactionDTO.getBarberId()));
        transaction.setBarber(barber);
        transaction.setBarberName(transactionDTO.getBarberName());
        transaction.setCustomerId(transactionDTO.getCustomerId());
        transaction.setCustomerName(transactionDTO.getCustomerName());
        transaction.setServices(transactionDTO.getServices().stream()
                .map(this::convertServiceItemToEntity)
                .collect(Collectors.toList()));
        transaction.setTotalAmount(transactionDTO.getTotalAmount());
        transaction.setBarberAmount(transactionDTO.getBarberAmount());
        transaction.setShopAmount(transactionDTO.getShopAmount());
        transaction.setPaymentMethod(Transaction.PaymentMethod.valueOf(transactionDTO.getPaymentMethod()));
        transaction.setDate(transactionDTO.getDate());
        transaction.setIsWalkIn(transactionDTO.getIsWalkIn());
        transaction.setNotes(transactionDTO.getNotes());
        transaction = transactionRepository.save(transaction);
        return convertToDTO(transaction);
    }

    @Transactional
    public void deleteTransaction(Long id) {
        if (!transactionRepository.existsById(id)) {
            throw new TransactionNotFoundException(id);
        }
        transactionRepository.deleteById(id);
    }

    private void validateTransactionDTO(TransactionDTO dto) {
        if (dto.getTotalAmount() < 0) {
            throw new TransactionValidationException("Valor total não pode ser negativo.");
        }
        if (dto.getBarberAmount() < 0 || dto.getShopAmount() < 0) {
            throw new TransactionValidationException("Valores do barbeiro e da barbearia não podem ser negativos.");
        }
        if (Math.abs(dto.getTotalAmount() - (dto.getBarberAmount() + dto.getShopAmount())) > 0.01) {
            throw new TransactionValidationException("A soma do valor do barbeiro e da barbearia deve ser igual ao valor total.");
        }
    }

    private TransactionDTO convertToDTO(Transaction transaction) {
        TransactionDTO dto = new TransactionDTO();
        dto.setId(transaction.getId());
        dto.setAppointmentId(transaction.getAppointmentId());
        dto.setBarberId(transaction.getBarber().getId());
        dto.setBarberName(transaction.getBarberName());
        dto.setCustomerId(transaction.getCustomerId());
        dto.setCustomerName(transaction.getCustomerName());
        dto.setServices(transaction.getServices().stream()
                .map(this::convertServiceItemToDTO)
                .collect(Collectors.toList()));
        dto.setTotalAmount(transaction.getTotalAmount());
        dto.setBarberAmount(transaction.getBarberAmount());
        dto.setShopAmount(transaction.getShopAmount());
        dto.setPaymentMethod(transaction.getPaymentMethod().name());
        dto.setDate(transaction.getDate());
        dto.setIsWalkIn(transaction.getIsWalkIn());
        dto.setNotes(transaction.getNotes());
        return dto;
    }

    private Transaction convertToEntity(TransactionDTO dto) {
        Transaction transaction = new Transaction();
        transaction.setAppointmentId(dto.getAppointmentId());
        Barber barber = barberRepository.findById(dto.getBarberId())
                .orElseThrow(() -> new BarberNotFoundException(dto.getBarberId()));
        transaction.setBarber(barber);
        transaction.setBarberName(dto.getBarberName());
        transaction.setCustomerId(dto.getCustomerId());
        transaction.setCustomerName(dto.getCustomerName());
        transaction.setServices(dto.getServices().stream()
                .map(this::convertServiceItemToEntity)
                .collect(Collectors.toList()));
        transaction.setTotalAmount(dto.getTotalAmount());
        transaction.setBarberAmount(dto.getBarberAmount());
        transaction.setShopAmount(dto.getShopAmount());
        transaction.setPaymentMethod(Transaction.PaymentMethod.valueOf(dto.getPaymentMethod()));
        transaction.setDate(dto.getDate());
        transaction.setIsWalkIn(dto.getIsWalkIn());
        transaction.setNotes(dto.getNotes());
        return transaction;
    }

    private TransactionDTO.ServiceItemDTO convertServiceItemToDTO(Transaction.ServiceItem item) {
        TransactionDTO.ServiceItemDTO dto = new TransactionDTO.ServiceItemDTO();
        dto.setServiceName(item.getServiceName());
        dto.setPrice(item.getPrice());
        return dto;
    }

    private Transaction.ServiceItem convertServiceItemToEntity(TransactionDTO.ServiceItemDTO dto) {
        Transaction.ServiceItem item = new Transaction.ServiceItem();
        item.setServiceName(dto.getServiceName());
        item.setPrice(dto.getPrice());
        return item;
    }
}