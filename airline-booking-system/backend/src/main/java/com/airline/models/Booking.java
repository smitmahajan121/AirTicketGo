package com.airline.models;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Booking Model
 * Represents main booking record with PNR and payment details
 * Matches the 'bookings' table in Supabase
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Booking {
    
    // Primary key
    private String id; // UUID
    
    // Unique booking reference
    @NotBlank(message = "PNR is required")
    @Size(min = 6, max = 6, message = "PNR must be 6 characters")
    private String pnr;
    
    // Foreign keys
    @NotNull(message = "User ID is required")
    private String userId; // UUID - references users table
    
    @NotBlank(message = "Flight ID is required")
    private String flightId; // references flights table
    
    // Dates
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    private LocalDateTime bookingDate;
    
    @NotNull(message = "Travel date is required")
    @Future(message = "Travel date must be in the future")
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate travelDate;
    
    // Status
    @NotBlank(message = "Status is required")
    @Pattern(regexp = "PENDING|CONFIRMED|CANCELLED|COMPLETED", 
             message = "Status must be PENDING, CONFIRMED, CANCELLED, or COMPLETED")
    private String status;
    
    // Passenger counts
    @NotNull(message = "Total passengers is required")
    @Min(value = 1, message = "At least one passenger required")
    @Max(value = 9, message = "Maximum 9 passengers per booking")
    private Integer totalPassengers;
    
    @NotNull(message = "Number of adults is required")
    @Min(value = 1, message = "At least one adult required")
    private Integer adults;
    
    @Min(value = 0, message = "Children count cannot be negative")
    private Integer children;
    
    @Min(value = 0, message = "Infants count cannot be negative")
    private Integer infants;
    
    // Fare breakdown
    @NotNull(message = "Base fare is required")
    @DecimalMin(value = "0.0", message = "Base fare must be positive")
    private BigDecimal baseFare;
    
    @NotNull(message = "Taxes amount is required")
    @DecimalMin(value = "0.0", message = "Taxes must be positive")
    private BigDecimal taxes;
    
    @DecimalMin(value = "0.0", message = "Convenience fee must be positive")
    private BigDecimal convenienceFee;
    
    @DecimalMin(value = "0.0", message = "Baggage fee must be positive")
    private BigDecimal baggageFee;
    
    @DecimalMin(value = "0.0", message = "Meal fee must be positive")
    private BigDecimal mealFee;
    
    @DecimalMin(value = "0.0", message = "Insurance fee must be positive")
    private BigDecimal insuranceFee;
    
    @DecimalMin(value = "0.0", message = "Seat fee must be positive")
    private BigDecimal seatFee;
    
    @DecimalMin(value = "0.0", message = "Discount must be positive")
    private BigDecimal discount;
    
    @NotNull(message = "Total amount is required")
    @DecimalMin(value = "0.0", message = "Total amount must be positive")
    private BigDecimal totalAmount;
    
    // Payment details
    @NotBlank(message = "Payment status is required")
    @Pattern(regexp = "PENDING|PAID|PAID_SIMULATED|FAILED|REFUNDED", 
             message = "Payment status must be valid")
    private String paymentStatus;
    
    private String paymentMethod;
    private String paymentId;
    
    // Contact information
    @NotBlank(message = "Contact email is required")
    @Email(message = "Invalid email format")
    private String contactEmail;
    
    @NotBlank(message = "Contact phone is required")
    @Pattern(regexp = "^[0-9]{10}$", message = "Phone must be 10 digits")
    private String contactPhone;
    
    private String emergencyContactName;
    private String emergencyContactPhone;
    
    // Additional details
    private String specialRequests;
    
    // GST details (optional)
    private String gstNumber;
    private String gstCompanyName;
    private String gstCompanyAddress;
    
    // Confirmation
    private Boolean confirmationSent;
    
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    private LocalDateTime confirmationSentAt;
    
    // Timestamps
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    private LocalDateTime createdAt;
    
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    private LocalDateTime updatedAt;
    
    // Related entities (not stored in DB, populated on fetch)
    private Flight flight;
    private List<Passenger> passengers;
    private List<BookingAddon> addons;
    
    // Helper methods
    public BigDecimal calculateTotalFees() {
        BigDecimal total = BigDecimal.ZERO;
        if (convenienceFee != null) total = total.add(convenienceFee);
        if (baggageFee != null) total = total.add(baggageFee);
        if (mealFee != null) total = total.add(mealFee);
        if (insuranceFee != null) total = total.add(insuranceFee);
        if (seatFee != null) total = total.add(seatFee);
        return total;
    }
    
    public BigDecimal calculateGrandTotal() {
        BigDecimal total = baseFare.add(taxes).add(calculateTotalFees());
        if (discount != null) {
            total = total.subtract(discount);
        }
        return total;
    }
    
    public boolean isConfirmed() {
        return "CONFIRMED".equals(status);
    }
    
    public boolean isCancelled() {
        return "CANCELLED".equals(status);
    }
    
    public boolean isPaid() {
        return "PAID".equals(paymentStatus) || "PAID_SIMULATED".equals(paymentStatus);
    }
}