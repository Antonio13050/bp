package com.bp.api.service;

import com.bp.api.dto.BarberDTO;
import com.bp.api.exception.BarberNotFoundException;
import com.bp.api.exception.BarberValidationException;
import com.bp.api.model.Barber;
import com.bp.api.repository.BarberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class BarberService {

    @Autowired
    private BarberRepository barberRepository;

    @Transactional
    public BarberDTO createBarber(BarberDTO barberDTO) {
        validateBarberDTO(barberDTO);
        Barber barber = convertToEntity(barberDTO);
        barber = barberRepository.save(barber);
        return convertToDTO(barber);
    }

    public List<BarberDTO> getAllBarbers() {
        return barberRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public BarberDTO getBarberById(Long id) {
        return barberRepository.findById(id)
                .map(this::convertToDTO)
                .orElseThrow(() -> new BarberNotFoundException(id));
    }

    @Transactional
    public BarberDTO updateBarber(Long id, BarberDTO barberDTO) {
        validateBarberDTO(barberDTO);
        Barber barber = barberRepository.findById(id)
                .orElseThrow(() -> new BarberNotFoundException(id));
        barber.setName(barberDTO.getName());
        barber.setPhone(barberDTO.getPhone());
        barber.setSpecialty(barberDTO.getSpecialty());
        barber.setCommissionPercentage(barberDTO.getCommissionPercentage());
        barber.setIsActive(barberDTO.getIsActive());
        barber = barberRepository.save(barber);
        return convertToDTO(barber);
    }

    @Transactional
    public void deleteBarber(Long id) {
        if (!barberRepository.existsById(id)) {
            throw new BarberNotFoundException(id);
        }
        barberRepository.deleteById(id);
    }

    private void validateBarberDTO(BarberDTO dto) {
        if (dto.getCommissionPercentage() < 0 || dto.getCommissionPercentage() > 100) {
            throw new BarberValidationException("Porcentagem de comissão deve estar entre 0 e 100.");
        }
    }

    private BarberDTO convertToDTO(Barber barber) {
        BarberDTO dto = new BarberDTO();
        dto.setId(barber.getId());
        dto.setName(barber.getName());
        dto.setPhone(barber.getPhone());
        dto.setSpecialty(barber.getSpecialty());
        dto.setCommissionPercentage(barber.getCommissionPercentage());
        dto.setIsActive(barber.getIsActive());
        return dto;
    }

    private Barber convertToEntity(BarberDTO dto) {
        Barber barber = new Barber();
        barber.setName(dto.getName());
        barber.setPhone(dto.getPhone());
        barber.setSpecialty(dto.getSpecialty());
        barber.setCommissionPercentage(dto.getCommissionPercentage());
        barber.setIsActive(dto.getIsActive());
        return barber;
    }
}