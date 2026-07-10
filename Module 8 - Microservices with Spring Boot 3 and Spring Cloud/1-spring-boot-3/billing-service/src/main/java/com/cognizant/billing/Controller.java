package com.cognizant.billing;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class Controller {
    @GetMapping("/billing")
    public Map<String, Object> all() {
        return Map.of("service", "billing-service", "status", "ok");
    }
}
