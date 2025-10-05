package com.airline.models;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Seat Model
 * Represents seat inventory and availability per flight per date
 * Matches the 'seats' table in Supabase
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Seat {
    
    // Primary key
    private String id; // UUID
    
    // Foreign keys
    @NotBlank(message = "Flight ID is required")
    private String flightId;
    
    @NotNull(message = "Travel date is required")
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate travelDate;
    
    // Seat details
    @NotBlank(message = "Seat number is required")
    private String seatNumber; // e.g., "12A", "15F"
    
    @NotBlank(message = "Seat class is required")
    @Pattern(regexp = "Economy|Business", message = "Seat class must be Economy or Business")
    private String seatClass;
    
    private Boolean isAvailable;
    
    // Seat characteristics
    private Boolean isWindow;
    private Boolean isAisle;
    private Boolean isMiddle;
    private Boolean extraLegroom;
    
    // Pricing
    @DecimalMin(value = "0.0", message = "Base price must be positive")
    private BigDecimal basePrice;
    
    @DecimalMin(value = "0.0", message = "Price modifier must be positive")
    private BigDecimal priceModifier; // Additional charge for premium features
    
    // Booking reference (if booked)
    private String bookingId; // UUID
    private String passengerId; // UUID
    
    // Timestamps
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    private LocalDateTime createdAt;
    
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    private LocalDateTime updatedAt;
    
    // Helper methods
    public BigDecimal getTotalPrice() {
        BigDecimal base = basePrice != null ? basePrice : BigDecimal.ZERO;
        BigDecimal modifier = priceModifier != null ? priceModifier : BigDecimal.ZERO;
        return base.add(modifier);
    }
    
    public boolean isBooked() {
        return bookingId != null && !bookingId.isEmpty();
    }
    
    public boolean isAvailableForBooking() {
        return (isAvailable != null && isAvailable) && !isBooked();
    }
    
    public String getSeatType() {
        if (isWindow != null && isWindow) return "Window";
        if (isAisle != null && isAisle) return "Aisle";
        if (isMiddle != null && isMiddle) return "Middle";
        return "Standard";
    }
    
    public boolean isPremium() {
        return (extraLegroom != null && extraLegroom) || 
               (priceModifier != null && priceModifier.compareTo(BigDecimal.ZERO) > 0);
    }
}
