package com.bp.api.service;

import com.bp.api.dto.ServiceDTO;
import com.bp.api.exception.ServiceNotFoundException;
import com.bp.api.exception.ServiceValidationException;
import com.bp.api.model.Service;
import com.bp.api.repository.ServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@org.springframework.stereotype.Service
public class ServiceService {

    @Autowired
    private ServiceRepository serviceRepository;

    @Transactional
    public ServiceDTO createService(ServiceDTO serviceDTO) {
        validateServiceDTO(serviceDTO);
        Service service = convertToEntity(serviceDTO);
        service = serviceRepository.save(service);
        return convertToDTO(service);
    }

    public List<ServiceDTO> getAllServices() {
        return serviceRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public ServiceDTO getServiceById(Long id) {
        return serviceRepository.findById(id)
                .map(this::convertToDTO)
                .orElseThrow(() -> new ServiceNotFoundException(id));
    }

    @Transactional
    public ServiceDTO updateService(Long id, ServiceDTO serviceDTO) {
        validateServiceDTO(serviceDTO);
        Service service = serviceRepository.findById(id)
                .orElseThrow(() -> new ServiceNotFoundException(id));
        service.setName(serviceDTO.getName());
        service.setDescription(serviceDTO.getDescription());
        service.setPrice(serviceDTO.getPrice());
        service.setDuration(serviceDTO.getDuration());
        service.setIsActive(serviceDTO.getIsActive());
        service = serviceRepository.save(service);
        return convertToDTO(service);
    }

    @Transactional
    public void deleteService(Long id) {
        if (!serviceRepository.existsById(id)) {
            throw new ServiceNotFoundException(id);
        }
        serviceRepository.deleteById(id);
    }

    private void validateServiceDTO(ServiceDTO dto) {
        if (dto.getPrice() < 0) {
            throw new ServiceValidationException("Preço não pode ser negativo.");
        }
        if (dto.getDuration() <= 0) {
            throw new ServiceValidationException("Duração deve ser maior que zero.");
        }
    }

    private ServiceDTO convertToDTO(Service service) {
        ServiceDTO dto = new ServiceDTO();
        dto.setId(service.getId());
        dto.setName(service.getName());
        dto.setDescription(service.getDescription());
        dto.setPrice(service.getPrice());
        dto.setDuration(service.getDuration());
        dto.setIsActive(service.getIsActive());
        return dto;
    }

    private Service convertToEntity(ServiceDTO dto) {
        Service service = new Service();
        service.setName(dto.getName());
        service.setDescription(dto.getDescription());
        service.setPrice(dto.getPrice());
        service.setDuration(dto.getDuration());
        service.setIsActive(dto.getIsActive());
        return service;
    }
}

