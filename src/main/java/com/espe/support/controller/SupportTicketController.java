package com.espe.support.controller;

import com.espe.support.dto.SupportTicketRequest;
import com.espe.support.dto.SupportTicketResponse;
import com.espe.support.model.Currency;
import com.espe.support.model.Status;
import com.espe.support.service.SupportTicketService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/v1/support-tickets")
public class SupportTicketController {

    private final SupportTicketService service;

    public SupportTicketController(SupportTicketService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<SupportTicketResponse> create(@Valid @RequestBody SupportTicketRequest req) {
        SupportTicketResponse created = service.create(req);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping
    public Page<SupportTicketResponse> search(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) Status status,
            @RequestParam(required = false) Currency currency,
            @RequestParam(required = false) BigDecimal minCost,
            @RequestParam(required = false) BigDecimal maxCost,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime to,
            @PageableDefault(size = 20) Pageable pageable
    ) {
        if (minCost != null && minCost.signum() < 0) throw new IllegalArgumentException("minCost must be >= 0");
        if (maxCost != null && maxCost.signum() < 0) throw new IllegalArgumentException("maxCost must be >= 0");
        if (from != null && to != null && from.isAfter(to)) throw new IllegalArgumentException("from must be <= to");

        return service.search(q, status, currency, minCost, maxCost, from, to, pageable);
    }
}
