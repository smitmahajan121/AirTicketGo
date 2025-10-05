package com.airline.config;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

import java.util.Arrays;

/**
 * Supabase Configuration
 * Loads Supabase credentials from environment variables
 */
@Configuration
public class SupabaseConfig {
    
    private final Dotenv dotenv;
    
    public SupabaseConfig() {
        // Load .env file
        try {
            this.dotenv = Dotenv.configure()
                    .directory("./")
                    .ignoreIfMissing()
                    .load();
        } catch (Exception e) {
            throw new RuntimeException("Failed to load environment variables", e);
        }
    }
    
    @Bean
    public String supabaseUrl() {
        String url = getEnvVar("SUPABASE_URL");
        if (url == null || url.isEmpty()) {
            throw new RuntimeException("SUPABASE_URL not set in environment variables");
        }
        return url;
    }
    
    @Bean
    public String supabaseServiceRoleKey() {
        String key = getEnvVar("SUPABASE_SERVICE_ROLE_KEY");
        if (key == null || key.isEmpty()) {
            throw new RuntimeException("SUPABASE_SERVICE_ROLE_KEY not set in environment variables");
        }
        return key;
    }
    
    @Bean
    public String supabaseAnonKey() {
        String key = getEnvVar("SUPABASE_ANON_KEY");
        if (key == null || key.isEmpty()) {
            throw new RuntimeException("SUPABASE_ANON_KEY not set in environment variables");
        }
        return key;
    }
    
    @Bean
    public String firebaseProjectId() {
        return getEnvVar("FIREBASE_PROJECT_ID", "");
    }
    
    /**
     * CORS configuration to allow frontend access
     */
    @Bean
    public CorsFilter corsFilter() {
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        CorsConfiguration config = new CorsConfiguration();
        
        // Allow credentials
        config.setAllowCredentials(true);
        
        // Allow origins from environment or default
        String allowedOrigins = getEnvVar("CORS_ALLOWED_ORIGINS", 
                "http://localhost:5500,http://127.0.0.1:5500,http://localhost:3000");
        config.setAllowedOrigins(Arrays.asList(allowedOrigins.split(",")));
        
        // Allow all headers
        config.addAllowedHeader("*");
        
        // Allow all methods
        config.addAllowedMethod("*");
        
        source.registerCorsConfiguration("/**", config);
        return new CorsFilter(source);
    }
    
    /**
     * Helper method to get environment variable
     */
    private String getEnvVar(String key) {
        // Try .env file first
        String value = dotenv.get(key);
        if (value != null && !value.isEmpty()) {
            return value;
        }
        // Fall back to system environment
        return System.getenv(key);
    }
    
    /**
     * Helper method to get environment variable with default
     */
    private String getEnvVar(String key, String defaultValue) {
        String value = getEnvVar(key);
        return (value != null && !value.isEmpty()) ? value : defaultValue;
    }
}
