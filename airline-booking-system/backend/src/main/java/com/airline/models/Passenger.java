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
 * Passenger Model
 * Represents individual passenger details for each booking
 * Matches the 'passengers' table in Supabase
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Passenger {
    
    // Primary key
    private String id; // UUID
    
    // Foreign key to booking
    @NotNull(message = "Booking ID is required")
    private String bookingId; // UUID
    
    // Personal information
    @NotBlank(message = "Title is required")
    @Pattern(regexp = "Mr|Ms|Mrs|Master|Miss", message = "Title must be Mr, Ms, Mrs, Master, or Miss")
    private String title;
    
    @NotBlank(message = "First name is required")
    @Size(min = 2, max = 50, message = "First name must be between 2 and 50 characters")
    private String firstName;
    
    @Size(max = 50, message = "Middle name must not exceed 50 characters")
    private String middleName;
    
    @NotBlank(message = "Last name is required")
    @Size(min = 2, max = 50, message = "Last name must be between 2 and 50 characters")
    private String lastName;
    
    @NotNull(message = "Date of birth is required")
    @Past(message = "Date of birth must be in the past")
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate dateOfBirth;
    
    @NotNull(message = "Age is required")
    @Min(value = 0, message = "Age cannot be negative")
    @Max(value = 150, message = "Age must be realistic")
    private Integer age;
    
    @NotBlank(message = "Gender is required")
    @Pattern(regexp = "Male|Female|Other", message = "Gender must be Male, Female, or Other")
    private String gender;
    
    @NotBlank(message = "Nationality is required")
    private String nationality;
    
    // ID proof
    @NotBlank(message = "ID type is required")
    @Pattern(regexp = "Aadhaar|Passport|Voter ID|Driving License|PAN Card", 
             message = "ID type must be valid")
    private String idType;
    
    @NotBlank(message = "ID number is required")
    private String idNumber;
    
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate idExpiry;
    
    private String passportCountry;
    
    // Passenger type
    @NotBlank(message = "Passenger type is required")
    @Pattern(regexp = "Adult|Child|Infant", message = "Passenger type must be Adult, Child, or Infant")
    private String passengerType;
    
    // Travel preferences
    private String seatNumber;
    
    @NotBlank(message = "Seat class is required")
    @Pattern(regexp = "Economy|Business", message = "Seat class must be Economy or Business")
    private String seatClass;
    
    @Pattern(regexp = "Vegetarian|Non-Vegetarian|Vegan|Jain|None", 
             message = "Meal preference must be valid")
    private String mealPreference;
    
    private String mealCode; // IATA meal codes: VGML, NVML, etc.
    
    // Special requirements
    private String specialAssistance;
    
    private Boolean wheelchairRequired;
    
    private Boolean medicalEquipment;
    
    // Fare details
    @NotNull(message = "Base fare is required")
    @DecimalMin(value = "0.0", message = "Base fare must be positive")
    private BigDecimal baseFare;
    
    @NotNull(message = "Taxes amount is required")
    @DecimalMin(value = "0.0", message = "Taxes must be positive")
    private BigDecimal taxes;
    
    @NotNull(message = "Total fare is required")
    @DecimalMin(value = "0.0", message = "Total fare must be positive")
    private BigDecimal totalFare;
    
    // Timestamps
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    private LocalDateTime createdAt;
    
    // Computed fields
    public String getFullName() {
        StringBuilder name = new StringBuilder(firstName);
        if (middleName != null && !middleName.isEmpty()) {
            name.append(" ").append(middleName);
        }
        name.append(" ").append(lastName);
        return name.toString();
    }
    
    public String getFormattedName() {
        return title + " " + getFullName();
    }
    
    // Calculate age from date of birth
    public static int calculateAge(LocalDate dateOfBirth) {
        if (dateOfBirth == null) return 0;
        LocalDate now = LocalDate.now();
        return now.getYear() - dateOfBirth.getYear() - 
               (now.getDayOfYear() < dateOfBirth.getDayOfYear() ? 1 : 0);
    }
    
    // Determine passenger type from age
    public static String determinePassengerType(int age) {
        if (age < 2) return "Infant";
        if (age < 12) return "Child";
        return "Adult";
    }
}
