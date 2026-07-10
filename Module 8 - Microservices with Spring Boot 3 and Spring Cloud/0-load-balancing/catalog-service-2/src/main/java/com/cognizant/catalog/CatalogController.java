package com.cognizant.catalog;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class CatalogController {
    @Value("${server.port}")
    private String port;

    @GetMapping("/catalog")
    public Map<String, Object> catalog() {
        return Map.of("service", "catalog", "port", port);
    }
}
