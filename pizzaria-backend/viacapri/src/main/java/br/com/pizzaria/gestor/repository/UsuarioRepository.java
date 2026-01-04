package br.com.pizzaria.gestor.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import br.com.pizzaria.gestor.model.Usuario;
import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {
    // Método crucial para a lógica de login
    Optional<Usuario> findByLogin(String login);
}