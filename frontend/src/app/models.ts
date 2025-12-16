export interface SupportTicketRequest {
  id?: number;
  ticketNumber: string;
  requesterName?: string;
  category?: string;
  estimatedCost?: number;
  currency?: string;
  dueDate?: string;
}

export interface SupportTicketResponse extends SupportTicketRequest {
  createdAt?: string;
  status?: string;
}
