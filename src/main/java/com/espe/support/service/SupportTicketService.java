package com.espe.support.service;

import com.espe.support.dto.SupportTicketRequest;
import com.espe.support.dto.SupportTicketResponse;
import com.espe.support.model.SupportTicket;
import com.espe.support.repository.SupportTicketRepository;
import com.espe.support.spec.SupportTicketSpecification;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import com.espe.support.model.Status;
import com.espe.support.model.Currency;

@Service
public class SupportTicketService {

    private final SupportTicketRepository repository;

    public SupportTicketService(SupportTicketRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public SupportTicketResponse create(SupportTicketRequest req) {
        SupportTicket entity = new SupportTicket();
        entity.setTicketNumber(req.getTicketNumber());
        entity.setRequesterName(req.getRequesterName());
        if (req.getStatus() != null) entity.setStatus(req.getStatus());
        if (req.getPriority() != null) entity.setPriority(req.getPriority());
        entity.setCategory(req.getCategory());
        entity.setEstimatedCost(req.getEstimatedCost());
        entity.setCurrency(req.getCurrency());
        entity.setDueDate(req.getDueDate());

        SupportTicket saved = repository.save(entity);

        return toResponse(saved);
    }

    public Page<SupportTicketResponse> search(String q, Status status, Currency currency, BigDecimal minCost, BigDecimal maxCost, LocalDateTime from, LocalDateTime to, Pageable pageable) {
        Specification<SupportTicket> spec = Specification.where(null);
        spec = spec.and(SupportTicketSpecification.textLike(q));
        spec = spec.and(SupportTicketSpecification.hasStatus(status));
        spec = spec.and(SupportTicketSpecification.hasCurrency(currency));
        spec = spec.and(SupportTicketSpecification.minCost(minCost));
        spec = spec.and(SupportTicketSpecification.maxCost(maxCost));
        spec = spec.and(SupportTicketSpecification.createdFrom(from));
        spec = spec.and(SupportTicketSpecification.createdTo(to));

        return repository.findAll(spec, pageable).map(this::toResponse);
    }

    private SupportTicketResponse toResponse(SupportTicket t) {
        SupportTicketResponse r = new SupportTicketResponse();
        r.setId(t.getId());
        r.setTicketNumber(t.getTicketNumber());
        r.setRequesterName(t.getRequesterName());
        r.setStatus(t.getStatus());
        r.setPriority(t.getPriority());
        r.setCategory(t.getCategory());
        r.setEstimatedCost(t.getEstimatedCost());
        r.setCurrency(t.getCurrency());
        r.setCreatedAt(t.getCreatedAt());
        r.setDueDate(t.getDueDate());
        return r;
    }
}
