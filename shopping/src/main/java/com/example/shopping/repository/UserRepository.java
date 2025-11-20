
// shopping/src/main/java/com/example/shopping/repository/UserRepository.java
package com.example.shopping.repository;

import com.example.shopping.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
}
