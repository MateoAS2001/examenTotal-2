package com.espe.support.dto;

import com.espe.support.model.Currency;
import com.espe.support.model.Priority;
import com.espe.support.model.Status;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

public class SupportTicketRequest {

    @NotBlank
    private String ticketNumber;

    @NotBlank
    private String requesterName;

    private Status status;

    private Priority priority;

    @NotBlank
    private String category;

    @DecimalMin(value = "0.0", inclusive = true)
    private BigDecimal estimatedCost;

    private Currency currency;

    private LocalDate dueDate;

    // getters and setters
    public String getTicketNumber() { return ticketNumber; }
    public void setTicketNumber(String ticketNumber) { this.ticketNumber = ticketNumber; }
    public String getRequesterName() { return requesterName; }
    public void setRequesterName(String requesterName) { this.requesterName = requesterName; }
    public Status getStatus() { return status; }
    public void setStatus(Status status) { this.status = status; }
    public Priority getPriority() { return priority; }
    public void setPriority(Priority priority) { this.priority = priority; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public BigDecimal getEstimatedCost() { return estimatedCost; }
    public void setEstimatedCost(BigDecimal estimatedCost) { this.estimatedCost = estimatedCost; }
    public Currency getCurrency() { return currency; }
    public void setCurrency(Currency currency) { this.currency = currency; }
    public LocalDate getDueDate() { return dueDate; }
    public void setDueDate(LocalDate dueDate) { this.dueDate = dueDate; }
}
