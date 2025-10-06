package com.bp.api.service;

import com.bp.api.dto.CustomerDTO;
import com.bp.api.exception.BarberNotFoundException;
import com.bp.api.exception.CustomerNotFoundException;
import com.bp.api.exception.CustomerValidationException;
import com.bp.api.model.Barber;
import com.bp.api.model.Customer;
import com.bp.api.repository.BarberRepository;
import com.bp.api.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private BarberRepository barberRepository;

    @Transactional
    public CustomerDTO createCustomer(CustomerDTO customerDTO) {
        validateCustomerDTO(customerDTO);
        Customer customer = convertToEntity(customerDTO);
        customer = customerRepository.save(customer);
        return convertToDTO(customer);
    }

    public List<CustomerDTO> getAllCustomers() {
        return customerRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public CustomerDTO getCustomerById(Long id) {
        return customerRepository.findById(id)
                .map(this::convertToDTO)
                .orElseThrow(() -> new CustomerNotFoundException(id));
    }

    @Transactional
    public CustomerDTO updateCustomer(Long id, CustomerDTO customerDTO) {
        validateCustomerDTO(customerDTO);
        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new CustomerNotFoundException(id));
        customer.setName(customerDTO.getName());
        customer.setPhone(customerDTO.getPhone());
        customer.setEmail(customerDTO.getEmail());
        customer.setBirthDate(customerDTO.getBirthDate());
        customer.setNotes(customerDTO.getNotes());
        if (customerDTO.getPreferredBarberId() != null) {
            Barber barber = barberRepository.findById(customerDTO.getPreferredBarberId())
                    .orElseThrow(() -> new BarberNotFoundException(customerDTO.getPreferredBarberId()));
            customer.setPreferredBarber(barber);
        }
        customer = customerRepository.save(customer);
        return convertToDTO(customer);
    }

    @Transactional
    public void deleteCustomer(Long id) {
        if (!customerRepository.existsById(id)) {
            throw new CustomerNotFoundException(id);
        }
        customerRepository.deleteById(id);
    }

    private void validateCustomerDTO(CustomerDTO dto) {
        if (dto.getPhone() != null && !dto.getPhone().matches("\\d{10,11}")) {
            throw new CustomerValidationException("Telefone deve conter 10 ou 11 dígitos numéricos.");
        }
    }

    private CustomerDTO convertToDTO(Customer customer) {
        CustomerDTO dto = new CustomerDTO();
        dto.setId(customer.getId());
        dto.setName(customer.getName());
        dto.setPhone(customer.getPhone());
        dto.setEmail(customer.getEmail());
        dto.setBirthDate(customer.getBirthDate());
        dto.setNotes(customer.getNotes());
        dto.setPreferredBarberId(customer.getPreferredBarber() != null ? customer.getPreferredBarber().getId() : null);
        return dto;
    }

    private Customer convertToEntity(CustomerDTO dto) {
        Customer customer = new Customer();
        customer.setName(dto.getName());
        customer.setPhone(dto.getPhone());
        customer.setEmail(dto.getEmail());
        customer.setBirthDate(dto.getBirthDate());
        customer.setNotes(dto.getNotes());
        if (dto.getPreferredBarberId() != null) {
            Barber barber = barberRepository.findById(dto.getPreferredBarberId())
                    .orElseThrow(() -> new BarberNotFoundException(dto.getPreferredBarberId()));
            customer.setPreferredBarber(barber);
        }
        return customer;
    }
}
