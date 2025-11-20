// shopping/src/main/java/com/example/shopping/service/ShoppingService.java

package com.example.shopping.service;

import com.example.shopping.model.*;
import com.example.shopping.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.math.BigDecimal;
import java.util.stream.Collectors;

@Service
@Transactional
public class ShoppingService {
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public ShoppingService(ProductRepository productRepository,
                           UserRepository userRepository) {
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }
    
@Transactional(readOnly = true)
public List<Product> getAllProducts() {
    return productRepository.findAll();
}
    @Transactional(readOnly = true)
public List<User> getAllUsers() {
    return userRepository.findAll();
}

    // 1. fetch products by ids
    @Transactional(readOnly = true)
    public List<Product> getProductsByIds(List<Long> ids) {
        if (ids == null || ids.isEmpty()) return Collections.emptyList();
        return productRepository.findByIdIn(ids);
    }

    // 2. fetch user (with basket)
    @Transactional(readOnly = true)
    public Optional<User> getUser(Long userId) {
        return userRepository.findById(userId);
    }

    // 2b. add product to user's basket
    public User addToBasket(Long userId, Long productId, int quantity) {
        User user = userRepository.findById(userId).orElseThrow(() -> new NoSuchElementException("User not found"));
        if (user.getBasket() == null) user.setBasket(new Basket());

        // If item with same product exists, increment quantity
        Optional<BasketItem> existing = user.getBasket().getItems().stream()
                .filter(i -> i.getProductId().equals(productId))
                .findFirst();

        if (existing.isPresent()) {
            existing.get().setQuantity(existing.get().getQuantity() + quantity);
        } else {
            user.getBasket().addItem(new BasketItem(productId, quantity));
        }

        userRepository.save(user);
        return user;
    }

    // 3. fake checkout: calculates totals and marks basket checked out
    public Map<String, Object> checkout(Long userId) {
        User user = userRepository.findById(userId).orElseThrow(() -> new NoSuchElementException("User not found"));
        Basket basket = user.getBasket();
        if (basket == null || basket.getItems().isEmpty()) {
            throw new IllegalStateException("Basket is empty");
        }
        // fetch products to compute totals
        List<Long> productIds = basket.getItems().stream().map(BasketItem::getProductId).collect(Collectors.toList());
        List<Product> products = productRepository.findByIdIn(productIds);
        Map<Long, Product> prodMap = products.stream().collect(Collectors.toMap(Product::getId, p -> p));

        BigDecimal total = BigDecimal.ZERO;
        List<Map<String, Object>> items = new ArrayList<>();
        for (BasketItem bi : basket.getItems()) {
            Product p = prodMap.get(bi.getProductId());
            BigDecimal price = p != null ? p.getPrice() : BigDecimal.ZERO;
            BigDecimal line = price.multiply(BigDecimal.valueOf(bi.getQuantity()));
            total = total.add(line);
            Map<String, Object> it = new HashMap<>();
            it.put("productId", bi.getProductId());
            it.put("productName", p != null ? p.getName() : "Unknown");
            it.put("quantity", bi.getQuantity());
            it.put("unitPrice", price);
            it.put("lineTotal", line);
            items.add(it);
        }

        // Mark basket checked out (fake)
        basket.setCheckedOut(true);
        userRepository.save(user);

        Map<String, Object> result = new HashMap<>();
        result.put("userId", userId);
        result.put("items", items);
        result.put("total", total);
        result.put("message", "Checkout successful (fake). No payment processed.");
        return result;
    }
}
