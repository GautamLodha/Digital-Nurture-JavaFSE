package com.cognizant.customers;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class Controller {
    @GetMapping("/customers")
    public Map<String, Object> all() {
        return Map.of("service", "customer-service", "status", "ok");
    }
}
