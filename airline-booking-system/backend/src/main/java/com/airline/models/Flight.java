package com.airline.models;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

/**
 * Flight Model
 * Represents master flight data with schedules and pricing
 * Matches the 'flights' table in Supabase
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Flight {
    
    // Primary key
    @NotBlank(message = "Flight ID is required")
    private String id; // e.g., "AI101", "6E201"
    
    // Flight information
    @NotBlank(message = "Flight number is required")
    private String flightNumber; // Display format: "AI 101"
    
    @NotBlank(message = "Airline code is required")
    private String airlineCode; // e.g., "AI", "6E"
    
    @NotBlank(message = "Airline name is required")
    private String airlineName; // e.g., "Air India"
    
    // Route information
    @NotBlank(message = "Origin is required")
    @Size(min = 3, max = 3, message = "Origin must be 3-letter airport code")
    private String origin; // e.g., "DEL"
    
    private String originName; // e.g., "New Delhi"
    
    @NotBlank(message = "Destination is required")
    @Size(min = 3, max = 3, message = "Destination must be 3-letter airport code")
    private String destination; // e.g., "BOM"
    
    private String destinationName; // e.g., "Mumbai"
    
    // Schedule
    @NotNull(message = "Departure time is required")
    @JsonFormat(pattern = "HH:mm:ss")
    private LocalTime departureTime;
    
    @NotNull(message = "Arrival time is required")
    @JsonFormat(pattern = "HH:mm:ss")
    private LocalTime arrivalTime;
    
    @NotBlank(message = "Duration is required")
    private String duration; // e.g., "2h 15m"
    
    // Aircraft details
    private String aircraftType; // e.g., "Boeing 737-800"
    
    // Capacity
    @NotNull(message = "Economy seats count is required")
    @Min(value = 0, message = "Economy seats cannot be negative")
    private Integer totalSeatsEconomy;
    
    @NotNull(message = "Business seats count is required")
    @Min(value = 0, message = "Business seats cannot be negative")
    private Integer totalSeatsBusiness;
    
    // Pricing
    @NotNull(message = "Economy base fare is required")
    @DecimalMin(value = "0.0", message = "Economy fare must be positive")
    private BigDecimal baseFareEconomy;
    
    @NotNull(message = "Business base fare is required")
    @DecimalMin(value = "0.0", message = "Business fare must be positive")
    private BigDecimal baseFareBusiness;
    
    // Operational details
    private List<String> availableDays; // ["Mon", "Tue", "Wed", ...]
    
    private Boolean active;
    
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    private LocalDateTime createdAt;
    
    // Helper methods
    public int getTotalSeats() {
        return (totalSeatsEconomy != null ? totalSeatsEconomy : 0) + 
               (totalSeatsBusiness != null ? totalSeatsBusiness : 0);
    }
    
    public String getRoute() {
        return origin + " → " + destination;
    }
    
    public String getRouteName() {
        return (originName != null ? originName : origin) + " → " + 
               (destinationName != null ? destinationName : destination);
    }
    
    public boolean isActive() {
        return active != null && active;
    }
    
    public BigDecimal getBaseFareForClass(String seatClass) {
        return "Business".equals(seatClass) ? baseFareBusiness : baseFareEconomy;
    }
}