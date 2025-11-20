// shopping/src/main/java/com/example/shopping/controller/UserController.java

package com.example.shopping.controller;

import com.example.shopping.model.User;
import com.example.shopping.service.ShoppingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final ShoppingService shoppingService;

    public UserController(ShoppingService shoppingService) {
        this.shoppingService = shoppingService;
    }

    // GET /api/users/{id}
    // GET /api/users  (returns all users)
@GetMapping
public ResponseEntity<?> getAllUsers() {
    return ResponseEntity.ok(shoppingService.getAllUsers());
}


    // POST /api/users/{id}/basket   body: {"productId": 1, "quantity": 2}
    @PostMapping("/{id}/basket")
    public ResponseEntity<?> addToBasket(@PathVariable("id") Long id, @RequestBody AddToBasketRequest req) {
        try {
            User updated = shoppingService.addToBasket(id, req.getProductId(), req.getQuantity());
            return ResponseEntity.ok(updated);
        } catch (NoSuchElementException e) {
            return ResponseEntity.status(404).body(Map.of("error", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(400).body(Map.of("error", e.getMessage()));
        }
    }

    // POST /api/users/{id}/checkout
    @PostMapping("/{id}/checkout")
    public ResponseEntity<?> checkout(@PathVariable("id") Long id) {
        try {
            var result = shoppingService.checkout(id);
            return ResponseEntity.ok(result);
        } catch (NoSuchElementException e) {
            return ResponseEntity.status(404).body(Map.of("error", e.getMessage()));
        } catch (IllegalStateException e) {
            return ResponseEntity.status(400).body(Map.of("error", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("error", e.getMessage()));
        }
    }

    // Small DTO for request
    static class AddToBasketRequest {
        private Long productId;
        private int quantity = 1;
        public AddToBasketRequest() {}
        public Long getProductId() { return productId; }
        public void setProductId(Long productId) { this.productId = productId; }
        public int getQuantity() { return quantity; }
        public void setQuantity(int quantity) { this.quantity = quantity; }
    }
}
