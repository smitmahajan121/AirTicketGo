package com.airline.services;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.apache.hc.client5.http.classic.methods.*;
import org.apache.hc.client5.http.impl.classic.CloseableHttpClient;
import org.apache.hc.client5.http.impl.classic.HttpClients;
import org.apache.hc.core5.http.ContentType;
import org.apache.hc.core5.http.io.entity.EntityUtils;
import org.apache.hc.core5.http.io.entity.StringEntity;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.Map;

/**
 * Supabase Client Service
 * Handles all HTTP requests to Supabase REST API
 */
@Service
public class SupabaseClientService {
    
    private static final Logger logger = LoggerFactory.getLogger(SupabaseClientService.class);
    
    private final String supabaseUrl;
    private final String serviceRoleKey;
    private final ObjectMapper objectMapper;
    private final CloseableHttpClient httpClient;
    
    @Autowired
    public SupabaseClientService(String supabaseUrl, String supabaseServiceRoleKey) {
        this.supabaseUrl = supabaseUrl;
        this.serviceRoleKey = supabaseServiceRoleKey;
        this.objectMapper = new ObjectMapper();
        this.httpClient = HttpClients.createDefault();
        
        logger.info("Supabase Client initialized with URL: {}", supabaseUrl);
    }
    
    /**
     * SELECT query (GET request)
     * 
     * @param table Table name
     * @param select Columns to select (default: *)
     * @param filters Map of column=value filters
     * @return JsonNode response
     */
    public JsonNode select(String table, String select, Map<String, String> filters) throws IOException {
        StringBuilder url = new StringBuilder(supabaseUrl)
                .append("/rest/v1/")
                .append(table)
                .append("?select=").append(select != null ? select : "*");
        
        // Add filters
        if (filters != null && !filters.isEmpty()) {
            filters.forEach((key, value) -> 
                url.append("&").append(key).append("=eq.").append(value));
        }
        
        HttpGet request = new HttpGet(url.toString());
        addHeaders(request);
        
        return executeRequest(request);
    }
    
    /**
     * SELECT single row (GET with single=true)
     */
    public JsonNode selectSingle(String table, String select, Map<String, String> filters) throws IOException {
        StringBuilder url = new StringBuilder(supabaseUrl)
                .append("/rest/v1/")
                .append(table)
                .append("?select=").append(select != null ? select : "*");
        
        if (filters != null && !filters.isEmpty()) {
            filters.forEach((key, value) -> 
                url.append("&").append(key).append("=eq.").append(value));
        }
        
        HttpGet request = new HttpGet(url.toString());
        addHeaders(request);
        request.addHeader("Accept", "application/vnd.pgrst.object+json");
        
        return executeRequest(request);
    }
    
    /**
     * INSERT (POST request)
     */
    public JsonNode insert(String table, Object data) throws IOException {
        String url = supabaseUrl + "/rest/v1/" + table;
        
        HttpPost request = new HttpPost(url);
        addHeaders(request);
        request.addHeader("Prefer", "return=representation");
        
        String jsonData = objectMapper.writeValueAsString(data);
        request.setEntity(new StringEntity(jsonData, ContentType.APPLICATION_JSON));
        
        return executeRequest(request);
    }
    
    /**
     * UPDATE (PATCH request)
     */
    public JsonNode update(String table, Object data, Map<String, String> filters) throws IOException {
        StringBuilder url = new StringBuilder(supabaseUrl)
                .append("/rest/v1/")
                .append(table);
        
        if (filters != null && !filters.isEmpty()) {
            url.append("?");
            filters.forEach((key, value) -> 
                url.append(key).append("=eq.").append(value).append("&"));
        }
        
        HttpPatch request = new HttpPatch(url.toString());
        addHeaders(request);
        request.addHeader("Prefer", "return=representation");
        
        String jsonData = objectMapper.writeValueAsString(data);
        request.setEntity(new StringEntity(jsonData, ContentType.APPLICATION_JSON));
        
        return executeRequest(request);
    }
    
    /**
     * DELETE (DELETE request)
     */
    public JsonNode delete(String table, Map<String, String> filters) throws IOException {
        StringBuilder url = new StringBuilder(supabaseUrl)
                .append("/rest/v1/")
                .append(table);
        
        if (filters != null && !filters.isEmpty()) {
            url.append("?");
            filters.forEach((key, value) -> 
                url.append(key).append("=eq.").append(value).append("&"));
        }
        
        HttpDelete request = new HttpDelete(url.toString());
        addHeaders(request);
        
        return executeRequest(request);
    }
    
    /**
     * Call PostgreSQL function (RPC)
     */
    public JsonNode rpc(String functionName, Map<String, Object> params) throws IOException {
        String url = supabaseUrl + "/rest/v1/rpc/" + functionName;
        
        HttpPost request = new HttpPost(url);
        addHeaders(request);
        
        String jsonData = objectMapper.writeValueAsString(params != null ? params : Map.of());
        request.setEntity(new StringEntity(jsonData, ContentType.APPLICATION_JSON));
        
        return executeRequest(request);
    }
    
    /**
     * Generate unique PNR
     */
    public String generatePNR() throws IOException {
        JsonNode result = rpc("generate_pnr", null);
        return result.asText();
    }
    
    /**
     * Add common headers to request
     */
    private void addHeaders(HttpUriRequestBase request) {
        request.addHeader("apikey", serviceRoleKey);
        request.addHeader("Authorization", "Bearer " + serviceRoleKey);
        request.addHeader("Content-Type", "application/json");
    }
    
    /**
     * Execute HTTP request and parse response
     */
    private JsonNode executeRequest(HttpUriRequestBase request) throws IOException {
        try {
            return httpClient.execute(request, response -> {
                int statusCode = response.getCode();
                String responseBody = EntityUtils.toString(response.getEntity());
                
                logger.debug("Supabase response [{}]: {}", statusCode, responseBody);
                
                if (statusCode >= 200 && statusCode < 300) {
                    if (responseBody == null || responseBody.isEmpty()) {
                        return objectMapper.createObjectNode();
                    }
                    return objectMapper.readTree(responseBody);
                } else {
                    logger.error("Supabase error [{}]: {}", statusCode, responseBody);
                    throw new IOException("Supabase request failed: " + responseBody);
                }
            });
        } catch (Exception e) {
            logger.error("Error executing Supabase request", e);
            throw new IOException("Failed to execute Supabase request", e);
        }
    }
    
    /**
     * Build complex query with filters, ordering, etc.
     */
    public static class QueryBuilder {
        private final StringBuilder url;
        
        public QueryBuilder(String baseUrl, String table) {
            this.url = new StringBuilder(baseUrl)
                    .append("/rest/v1/")
                    .append(table)
                    .append("?");
        }
        
        public QueryBuilder select(String columns) {
            url.append("select=").append(columns).append("&");
            return this;
        }
        
        public QueryBuilder eq(String column, String value) {
            url.append(column).append("=eq.").append(value).append("&");
            return this;
        }
        
        public QueryBuilder neq(String column, String value) {
            url.append(column).append("=neq.").append(value).append("&");
            return this;
        }
        
        public QueryBuilder gt(String column, String value) {
            url.append(column).append("=gt.").append(value).append("&");
            return this;
        }
        
        public QueryBuilder lt(String column, String value) {
            url.append(column).append("=lt.").append(value).append("&");
            return this;
        }
        
        public QueryBuilder order(String column, boolean ascending) {
            url.append("order=").append(column).append(".")
               .append(ascending ? "asc" : "desc").append("&");
            return this;
        }
        
        public QueryBuilder limit(int count) {
            url.append("limit=").append(count).append("&");
            return this;
        }
        
        public String build() {
            return url.toString();
        }
    }
}
