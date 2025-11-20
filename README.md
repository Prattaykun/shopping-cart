
# 🛍️ Shopping App (Spring Boot + Next.js + Docker PostgreSQL)

A complete full-stack shopping application built with:

* **Spring Boot 3.5+**
* **Next.js 14 (App Router)**
* **Dockerised PostgreSQL 15**
* REST API for Products, Users, Basket & Checkout
* LocalStorage cart on frontend
* Clean, production-ready structure

Ideal for learning **full-stack architecture**, **Java + React integration**, and **Docker-based DB workflows**.

---

## ⚡ Quick Start (Run Entire Project)

### **1️⃣ Start PostgreSQL (Docker)**

From project root/shopping:

```bash
docker compose up -d
```

This launches:

| Service       | Port | Notes                        |
| ------------- | ---- | ---------------------------- |
| PostgreSQL 15 | 5432 | Persistent via Docker volume |

DB credentials:

```
DB: shoppingdb
USER: shopping
PASS: shoppingpass
PORT: 5432
```

Validate DB is running:

```bash
docker ps
```

---

### **2️⃣ Run Backend (Spring Boot)**

Open a terminal inside the `shopping/` folder:

```bash
mvn spring-boot:run
```

Backend URL:

```
http://localhost:8080/api
```

---

### **3️⃣ Run Frontend (Next.js)**

Inside `frontend/`:

```bash
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:3000
```

It automatically connects to:

```
NEXT_PUBLIC_API_BASE=http://localhost:8080/api
```

---

# 🗄️ Database Schema & Seed Data

Tables created:

### ✔ products

### ✔ users

### ✔ baskets

### ✔ basket_items

Seed data (auto-loaded into Postgres):

```sql
INSERT INTO products (id, name, description, price)
VALUES
(1, 'Coffee Mug', 'Ceramic mug', 9.99),
(2, 'T-Shirt', '100% cotton', 19.99),
(3, 'Notebook', 'A5 lined notebook', 4.50);

INSERT INTO users (id, email, first_name, last_name)
VALUES
(1, 'john.doe@example.com', 'John', 'Doe'),
(2, 'alice@example.com', 'Alice', 'Smith');
```

---

# 📡 API Endpoints

## Products

| Method | Endpoint                | Description        |
| ------ | ----------------------- | ------------------ |
| GET    | `/api/products`         | Fetch all products |
| GET    | `/api/products?ids=1,2` | Fetch by IDs       |

## Users

| Method | Endpoint          | Description     |
| ------ | ----------------- | --------------- |
| GET    | `/api/users`      | Fetch all users |
| GET    | `/api/users/{id}` | Fetch one user  |

## Basket & Checkout

| Method | Endpoint                   | Description        |
| ------ | -------------------------- | ------------------ |
| POST   | `/api/users/{id}/basket`   | Add item to basket |
| POST   | `/api/users/{id}/checkout` | Fake checkout      |

---



# 🛒 Frontend Features

* Product listing
* Basket page (editable quantity)
* Checkout page with user selection
* Persistent cart (localStorage)
* Calls Spring Boot REST API
* Graceful fallback for images

---

# 🛠 Backend Features

* REST API with clear controller-service-repo layers
* JPA entity relationships:

  * `User → Basket → BasketItems`
* Hibernate schema auto-update
* CORS enabled for localhost:3000
* DTOs for clean request/response bodies

---

# 🐳 Docker Compose (Postgres)

```yaml
services:
  db:
    image: postgres:15
    restart: unless-stopped
    environment:
      POSTGRES_DB: shoppingdb
      POSTGRES_USER: shopping
      POSTGRES_PASSWORD: shoppingpass
      TZ: Asia/Kolkata
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:
```

---

# 🧪 Test APIs (Postman)

### Get all products

```
GET http://localhost:8080/api/products
```

### Add product to basket

```
POST http://localhost:8080/api/users/1/basket
{
  "productId": 2,
  "quantity": 1
}
```

### Checkout

```
POST http://localhost:8080/api/users/1/checkout
```

---



# 🤝 Contributing

1. Fork repo
2. Create a feature branch
3. Commit changes
4. Submit Pull Request

---

