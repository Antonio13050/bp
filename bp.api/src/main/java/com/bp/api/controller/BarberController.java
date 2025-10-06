package com.bp.api.controller;

import com.bp.api.dto.BarberDTO;
import com.bp.api.service.BarberService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/barbers")
public class BarberController {

    @Autowired
    private BarberService barberService;

    @PostMapping
    public ResponseEntity<BarberDTO> createBarber(@Valid @RequestBody BarberDTO barberDTO) {
        BarberDTO createdBarber = barberService.createBarber(barberDTO);
        return ResponseEntity.ok(createdBarber);
    }

    @GetMapping
    public ResponseEntity<List<BarberDTO>> getAllBarbers() {
        return ResponseEntity.ok(barberService.getAllBarbers());
    }

    @GetMapping("/{id}")
    public ResponseEntity<BarberDTO> getBarberById(@PathVariable Long id) {
        BarberDTO barberDTO = barberService.getBarberById(id);
        return ResponseEntity.ok(barberDTO);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BarberDTO> updateBarber(@PathVariable Long id, @Valid @RequestBody BarberDTO barberDTO) {
        BarberDTO updatedBarber = barberService.updateBarber(id, barberDTO);
        return ResponseEntity.ok(updatedBarber);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBarber(@PathVariable Long id) {
        barberService.deleteBarber(id);
        return ResponseEntity.noContent().build();
    }
}