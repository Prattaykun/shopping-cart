// shopping/src/main/java/com/example/shopping/model/User.java

package com.example.shopping.model;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String email;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "last_name")
    private String lastName;

    @OneToOne(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "basket_id")
    private Basket basket;

    public User() {}
    public User(Long id, String email, String firstName, String lastName) {
        this.id = id; this.email = email; this.firstName = firstName; this.lastName = lastName;
        this.basket = new Basket(); // empty basket by default
    }

    // getters & setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public Basket getBasket() { return basket; }
    public void setBasket(Basket basket) { this.basket = basket; }
}
