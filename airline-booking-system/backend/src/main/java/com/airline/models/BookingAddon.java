package com.airline.models;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Booking Addon Model
 * Represents additional services (baggage, meals, insurance, etc.)
 * Matches the 'bookings_addons' table in Supabase
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookingAddon {
    
    // Primary key
    private String id; // UUID
    
    // Foreign keys
    @NotNull(message = "Booking ID is required")
    private String bookingId; // UUID
    
    private String passengerId; // UUID - optional, specific to passenger
    
    // Addon details
    @NotBlank(message = "Addon type is required")
    @Pattern(regexp = "baggage|meal|insurance|seat|other", 
             message = "Addon type must be baggage, meal, insurance, seat, or other")
    private String addonType;
    
    @NotBlank(message = "Addon name is required")
    private String addonName;
    
    private String addonDescription;
    
    @NotNull(message = "Quantity is required")
    @Min(value = 1, message = "Quantity must be at least 1")
    private Integer quantity;
    
    @NotNull(message = "Price is required")
    @DecimalMin(value = "0.0", message = "Price must be positive")
    private BigDecimal price;
    
    // Timestamps
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    private LocalDateTime createdAt;
    
    // Helper methods
    public BigDecimal getTotalPrice() {
        return price.multiply(new BigDecimal(quantity));
    }
    
    public boolean isBaggage() {
        return "baggage".equals(addonType);
    }
    
    public boolean isMeal() {
        return "meal".equals(addonType);
    }
    
    public boolean isInsurance() {
        return "insurance".equals(addonType);
    }
    
    public boolean isSeat() {
        return "seat".equals(addonType);
    }
}
