// shopping/src/main/java/com/example/shopping/controller/ProductController.java

package com.example.shopping.controller;

import com.example.shopping.model.Product;
import com.example.shopping.service.ShoppingService;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    private final ShoppingService shoppingService;

    public ProductController(ShoppingService shoppingService) {
        this.shoppingService = shoppingService;
    }

    // GET /api/products?ids=1,2,3
  // GET /api/products?ids=1,2,3  OR GET /api/products (all products)
@GetMapping
public List<Product> getProductsByIds(@RequestParam(value = "ids", required = false) String idsParam) {
    if (idsParam == null || idsParam.trim().isEmpty()) {
        // return all products when no ids param provided
        return shoppingService.getAllProducts();
    }
    List<Long> ids = Arrays.stream(idsParam.split(","))
            .map(String::trim)
            .filter(s -> !s.isEmpty())
            .map(Long::valueOf)
            .collect(Collectors.toList());
    return shoppingService.getProductsByIds(ids);
}

}
