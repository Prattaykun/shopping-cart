// shopping/src/main/java/com/example/shopping/model/BasketItem.java

package com.example.shopping.model;

import jakarta.persistence.*;

@Entity
@Table(name = "basket_items")
public class BasketItem {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long productId;
    private int quantity;

    // optional cached price or name could be added
    public BasketItem() {}
    public BasketItem(Long productId, int quantity) { this.productId = productId; this.quantity = quantity; }

    // getters & setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getProductId() { return productId; }
    public void setProductId(Long productId) { this.productId = productId; }
    public int getQuantity() { return quantity; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
}
