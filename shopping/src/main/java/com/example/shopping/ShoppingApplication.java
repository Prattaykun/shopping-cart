// shopping/src/main/java/com/example/shopping/ShoppingApplication.java

package com.example.shopping;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import java.util.TimeZone;

@SpringBootApplication
public class ShoppingApplication {
    public static void main(String[] args) {
        // set JVM default timezone before Spring starts
        TimeZone.setDefault(TimeZone.getTimeZone("Asia/Kolkata"));
        SpringApplication.run(ShoppingApplication.class, args);
    }
}
