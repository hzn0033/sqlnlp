package com.example.analytics.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import java.util.*;

@Service
@RequiredArgsConstructor
public class NlpService {

    private final JdbcTemplate jdbcTemplate;

    public String translateToSql(String nlpQuery) {
        String lowerQuery = nlpQuery.toLowerCase();
        
        if (lowerQuery.contains("revenue") || lowerQuery.contains("sales") || lowerQuery.contains("money")) {
            return "SELECT month as name, revenue as value FROM sales_data WHERE year = 2023 ORDER BY id ASC;";
        } else if (lowerQuery.contains("user") || lowerQuery.contains("customer") || lowerQuery.contains("people")) {
            return "SELECT region as name, count(*) as value FROM customers GROUP BY region;";
        } else {
            return "SELECT category as name, count as value FROM general_metrics LIMIT 5;";
        }
    }

    public List<Map<String, Object>> executeQuery(String sql) {
        return jdbcTemplate.queryForList(sql);
    }
}
