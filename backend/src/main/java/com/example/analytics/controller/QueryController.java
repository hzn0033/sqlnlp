package com.example.analytics.controller;

import com.example.analytics.service.NlpService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.List;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class QueryController {

    private final NlpService nlpService;

    @PostMapping("/query")
    public ResponseEntity<?> handleNaturalLanguageQuery(@RequestBody Map<String, String> request) {
        String nlpQuery = request.get("query");
        
        String generatedSql = nlpService.translateToSql(nlpQuery);
        List<Map<String, Object>> data = nlpService.executeQuery(generatedSql);
        
        return ResponseEntity.ok(Map.of(
            "sql", generatedSql,
            "data", data
        ));
    }
}
