package com.airline.models;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * User Model
 * Represents user profile linked to Firebase Authentication
 * Matches the 'users' table in Supabase
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {
    
    // Primary key (Supabase UUID)
    private String id;
    
    // Firebase UID for authentication
    @NotBlank(message = "Firebase UID is required")
    private String firebaseUid;
    
    // Basic information
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;
    
    @NotBlank(message = "Full name is required")
    @Size(min = 2, max = 100, message = "Full name must be between 2 and 100 characters")
    private String fullName;
    
    @Pattern(regexp = "^[0-9]{10}$", message = "Phone must be 10 digits")
    private String phone;
    
    // Additional profile information
    @Past(message = "Date of birth must be in the past")
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate dateOfBirth;
    
    @Pattern(regexp = "Male|Female|Other", message = "Gender must be Male, Female, or Other")
    private String gender;
    
    private String nationality;
    
    // Timestamps
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    private LocalDateTime createdAt;
    
    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    private LocalDateTime updatedAt;
    
    // Helper methods
    public boolean isProfileComplete() {
        return fullName != null && !fullName.isEmpty() &&
               email != null && !email.isEmpty() &&
               phone != null && !phone.isEmpty();
    }
    
    public int getAge() {
        if (dateOfBirth == null) return 0;
        LocalDate now = LocalDate.now();
        return now.getYear() - dateOfBirth.getYear() - 
               (now.getDayOfYear() < dateOfBirth.getDayOfYear() ? 1 : 0);
    }
}