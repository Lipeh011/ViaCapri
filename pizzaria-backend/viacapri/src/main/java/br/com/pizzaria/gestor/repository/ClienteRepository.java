package br.com.pizzaria.gestor.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import br.com.pizzaria.gestor.model.Cliente;
import java.util.Optional;

public interface ClienteRepository extends JpaRepository<Cliente, Long> {

    Optional<Cliente> findByEmail(String email);
}