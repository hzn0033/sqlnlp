package com.example.analytics.service;

import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;
import lombok.RequiredArgsConstructor;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final JdbcTemplate jdbcTemplate;

    @Override
    public void run(String... args) throws Exception {
        // Create tables
        jdbcTemplate.execute("CREATE TABLE IF NOT EXISTS sales_data (id SERIAL PRIMARY KEY, year INT, month VARCHAR(20), revenue INT)");
        jdbcTemplate.execute("CREATE TABLE IF NOT EXISTS customers (id SERIAL PRIMARY KEY, region VARCHAR(50), name VARCHAR(50))");
        jdbcTemplate.execute("CREATE TABLE IF NOT EXISTS general_metrics (id SERIAL PRIMARY KEY, category VARCHAR(50), count INT)");

        // Check if data exists
        Integer count = jdbcTemplate.queryForObject("SELECT COUNT(*) FROM sales_data", Integer.class);
        if (count != null && count == 0) {
            jdbcTemplate.execute("INSERT INTO sales_data (year, month, revenue) VALUES (2023, 'Jan', 12000), (2023, 'Feb', 15000), (2023, 'Mar', 14000), (2023, 'Apr', 22000), (2023, 'May', 18000), (2023, 'Jun', 25000)");
            
            jdbcTemplate.execute("INSERT INTO customers (region, name) VALUES ('North America', 'Alice'), ('North America', 'Bob'), ('Europe', 'Charlie'), ('Asia', 'David'), ('Asia', 'Eve'), ('Asia', 'Frank'), ('South America', 'Grace')");
            
            jdbcTemplate.execute("INSERT INTO general_metrics (category, count) VALUES ('A', 10), ('B', 20), ('C', 30), ('D', 40)");
        }
    }
}
