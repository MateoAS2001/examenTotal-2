package com.espe.support.spec;

import com.espe.support.model.Currency;
import com.espe.support.model.SupportTicket;
import com.espe.support.model.Status;
import org.springframework.data.jpa.domain.Specification;

import jakarta.persistence.criteria.Predicate;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public class SupportTicketSpecification {

    public static Specification<SupportTicket> textLike(String q) {
        return (root, query, cb) -> {
            if (q == null || q.isBlank()) return null;
            String pattern = "%" + q.toLowerCase() + "%";
            Predicate p1 = cb.like(cb.lower(root.get("ticketNumber")), pattern);
            Predicate p2 = cb.like(cb.lower(root.get("requesterName")), pattern);
            return cb.or(p1, p2);
        };
    }

    public static Specification<SupportTicket> hasStatus(Status status) {
        return (root, query, cb) -> status == null ? null : cb.equal(root.get("status"), status);
    }

    public static Specification<SupportTicket> hasCurrency(Currency currency) {
        return (root, query, cb) -> currency == null ? null : cb.equal(root.get("currency"), currency);
    }

    public static Specification<SupportTicket> minCost(BigDecimal min) {
        return (root, query, cb) -> min == null ? null : cb.greaterThanOrEqualTo(root.get("estimatedCost"), min);
    }

    public static Specification<SupportTicket> maxCost(BigDecimal max) {
        return (root, query, cb) -> max == null ? null : cb.lessThanOrEqualTo(root.get("estimatedCost"), max);
    }

    public static Specification<SupportTicket> createdFrom(LocalDateTime from) {
        return (root, query, cb) -> from == null ? null : cb.greaterThanOrEqualTo(root.get("createdAt"), from);
    }

    public static Specification<SupportTicket> createdTo(LocalDateTime to) {
        return (root, query, cb) -> to == null ? null : cb.lessThanOrEqualTo(root.get("createdAt"), to);
    }
}
