package br.com.pizzaria.gestor.controller;

import br.com.pizzaria.gestor.model.Pizza;
import br.com.pizzaria.gestor.repository.PizzaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/pizzas")
public class PizzaController {
    @Autowired
    private PizzaRepository pizzaRepository;

    @GetMapping
    public List<Pizza> listar() {
        return pizzaRepository.findAll();
    }

    @PostMapping
    public Pizza cadastrar(@RequestBody Pizza pizza) {
        return pizzaRepository.save(pizza);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Pizza> alterar(@PathVariable Long id, @RequestBody Pizza pizzaDetalhes) {
        return pizzaRepository.findById(id).map(pizza -> {
                    pizza.setNome(pizzaDetalhes.getNome());
                    pizza.setIngredientes(pizzaDetalhes.getIngredientes());
                    pizza.setPreco(pizzaDetalhes.getPreco());
                    Pizza pizzaAtualizada = pizzaRepository.save(pizza);
                    return ResponseEntity.ok(pizzaAtualizada);
                }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> apagar(@PathVariable Long id) {
        return pizzaRepository.findById(id)
                .map(pizza -> {
                    pizzaRepository.delete(pizza);
                    return ResponseEntity.ok().<Void>build();
                }).orElse(ResponseEntity.notFound().build());
    }
}