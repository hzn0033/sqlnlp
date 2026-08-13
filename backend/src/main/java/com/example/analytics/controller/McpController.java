package com.example.analytics.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/mcp")
public class McpController {

    @GetMapping("/tools")
    public ResponseEntity<?> getMcpTools() {
        return ResponseEntity.ok(Map.of(
            "tools", List.of(
                Map.of(
                    "name", "translate_to_sql",
                    "description", "Translates natural language questions into executable SQL queries.",
                    "parameters", Map.of(
                        "type", "object",
                        "properties", Map.of(
                            "query", Map.of("type", "string", "description", "The natural language query")
                        )
                    )
                ),
                Map.of(
                    "name", "execute_sql",
                    "description", "Executes an SQL query against the analytics database.",
                    "parameters", Map.of(
                        "type", "object",
                        "properties", Map.of(
                            "sql", Map.of("type", "string", "description", "The SQL query to execute")
                        )
                    )
                )
            )
        ));
    }
}
