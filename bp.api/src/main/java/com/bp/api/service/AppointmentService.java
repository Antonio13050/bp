package com.bp.api.service;

import com.bp.api.dto.AppointmentDTO;
import com.bp.api.exception.AppointmentNotFoundException;
import com.bp.api.exception.AppointmentValidationException;
import com.bp.api.exception.BarberNotFoundException;
import com.bp.api.model.Appointment;
import com.bp.api.model.Barber;
import com.bp.api.repository.AppointmentRepository;
import com.bp.api.repository.BarberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    @Autowired
    private BarberRepository barberRepository;

    @Transactional
    public AppointmentDTO createAppointment(AppointmentDTO appointmentDTO) {
        validateAppointmentDTO(appointmentDTO);
        Appointment appointment = convertToEntity(appointmentDTO);
        appointment = appointmentRepository.save(appointment);
        return convertToDTO(appointment);
    }

    public List<AppointmentDTO> getAllAppointments() {
        return appointmentRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    public AppointmentDTO getAppointmentById(Long id) {
        return appointmentRepository.findById(id)
                .map(this::convertToDTO)
                .orElseThrow(() -> new AppointmentNotFoundException(id));
    }

    @Transactional
    public AppointmentDTO updateAppointment(Long id, AppointmentDTO appointmentDTO) {
        validateAppointmentDTO(appointmentDTO);
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new AppointmentNotFoundException(id));
        appointment.setCustomerId(appointmentDTO.getCustomerId());
        appointment.setCustomerName(appointmentDTO.getCustomerName());
        appointment.setCustomerPhone(appointmentDTO.getCustomerPhone());
        Barber barber = barberRepository.findById(appointmentDTO.getBarberId())
                .orElseThrow(() -> new BarberNotFoundException(appointmentDTO.getBarberId()));
        appointment.setBarber(barber);
        appointment.setBarberName(appointmentDTO.getBarberName());
        appointment.setServices(appointmentDTO.getServices().stream()
                .map(this::convertServiceItemToEntity)
                .collect(Collectors.toList()));
        appointment.setDate(appointmentDTO.getDate());
        appointment.setTime(appointmentDTO.getTime());
        appointment.setDuration(appointmentDTO.getDuration());
        appointment.setTotalPrice(appointmentDTO.getTotalPrice());
        appointment.setStatus(Appointment.Status.valueOf(appointmentDTO.getStatus()));
        appointment.setNotes(appointmentDTO.getNotes());
        appointment = appointmentRepository.save(appointment);
        return convertToDTO(appointment);
    }

    @Transactional
    public AppointmentDTO updateAppointmentStatus(Long id, String status) {
        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new AppointmentNotFoundException(id));
        try {
            Appointment.Status newStatus = Appointment.Status.valueOf(status);
            appointment.setStatus(newStatus);
        } catch (IllegalArgumentException e) {
            throw new AppointmentValidationException("Status inválido: " + status);
        }
        appointment = appointmentRepository.save(appointment);
        return convertToDTO(appointment);
    }

    @Transactional
    public void deleteAppointment(Long id) {
        if (!appointmentRepository.existsById(id)) {
            throw new AppointmentNotFoundException(id);
        }
        appointmentRepository.deleteById(id);
    }

    private void validateAppointmentDTO(AppointmentDTO dto) {
        if (dto.getTotalPrice() < 0) {
            throw new AppointmentValidationException("Preço total não pode ser negativo.");
        }
        try {
            LocalTime.parse(dto.getTime());
        } catch (Exception e) {
            throw new AppointmentValidationException("Horário inválido.");
        }
    }

    private AppointmentDTO convertToDTO(Appointment appointment) {
        AppointmentDTO dto = new AppointmentDTO();
        dto.setId(appointment.getId());
        dto.setCustomerId(appointment.getCustomerId());
        dto.setCustomerName(appointment.getCustomerName());
        dto.setCustomerPhone(appointment.getCustomerPhone());
        dto.setBarberId(appointment.getBarber().getId());
        dto.setBarberName(appointment.getBarberName());
        dto.setServices(appointment.getServices().stream()
                .map(this::convertServiceItemToDTO)
                .collect(Collectors.toList()));
        dto.setDate(appointment.getDate());
        dto.setTime(appointment.getTime());
        dto.setDuration(appointment.getDuration());
        dto.setTotalPrice(appointment.getTotalPrice());
        dto.setStatus(appointment.getStatus().name());
        dto.setNotes(appointment.getNotes());
        return dto;
    }

    private Appointment convertToEntity(AppointmentDTO dto) {
        Appointment appointment = new Appointment();
        appointment.setCustomerId(dto.getCustomerId());
        appointment.setCustomerName(dto.getCustomerName());
        appointment.setCustomerPhone(dto.getCustomerPhone());
        Barber barber = barberRepository.findById(dto.getBarberId())
                .orElseThrow(() -> new BarberNotFoundException(dto.getBarberId()));
        appointment.setBarber(barber);
        appointment.setBarberName(dto.getBarberName());
        appointment.setServices(dto.getServices().stream()
                .map(this::convertServiceItemToEntity)
                .collect(Collectors.toList()));
        appointment.setDate(dto.getDate());
        appointment.setTime(dto.getTime());
        appointment.setDuration(dto.getDuration());
        appointment.setTotalPrice(dto.getTotalPrice());
        appointment.setStatus(Appointment.Status.valueOf(dto.getStatus()));
        appointment.setNotes(dto.getNotes());
        return appointment;
    }

    private AppointmentDTO.ServiceItemDTO convertServiceItemToDTO(Appointment.ServiceItem item) {
        AppointmentDTO.ServiceItemDTO dto = new AppointmentDTO.ServiceItemDTO();
        dto.setServiceId(item.getServiceId());
        dto.setServiceName(item.getServiceName());
        dto.setPrice(item.getPrice());
        return dto;
    }

    private Appointment.ServiceItem convertServiceItemToEntity(AppointmentDTO.ServiceItemDTO dto) {
        Appointment.ServiceItem item = new Appointment.ServiceItem();
        item.setServiceId(dto.getServiceId());
        item.setServiceName(dto.getServiceName());
        item.setPrice(dto.getPrice());
        return item;
    }
}
