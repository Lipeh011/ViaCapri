package br.com.pizzaria.gestor.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import br.com.pizzaria.gestor.model.Pizza;

public interface PizzaRepository extends JpaRepository<Pizza, Long> {}