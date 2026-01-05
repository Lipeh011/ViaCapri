package br.com.pizzaria.gestor.controller;

import br.com.pizzaria.gestor.dto.ClienteLoginDTO;
import br.com.pizzaria.gestor.dto.ClienteRegistroDTO;
import br.com.pizzaria.gestor.model.Cliente;
import br.com.pizzaria.gestor.repository.ClienteRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/clientes")
public class ClienteController {

    @Autowired
    private ClienteRepository repository;

    // --- Endpoint: "Ainda não tem cadastro" (Registro) ---
    @PostMapping("/register")
    public ResponseEntity<?> registrarCliente(@Valid @RequestBody ClienteRegistroDTO dto) {

        // 1. Verifica se o email já existe
        if (repository.findByEmail(dto.getEmail()).isPresent()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Erro: Email já está em uso.");
        }

        // 2. Converte o DTO para o Modelo Cliente
        Cliente novoCliente = new Cliente();
        novoCliente.setNome(dto.getNome());
        novoCliente.setEmail(dto.getEmail());
        novoCliente.setSenha(dto.getSenha());
        novoCliente.setCpf(dto.getCpf());
        novoCliente.setEndereco(dto.getEndereco());

        // 3. Salva no banco
        Cliente clienteSalvo = repository.save(novoCliente);
        return ResponseEntity.status(HttpStatus.CREATED).body(clienteSalvo);
    }

    // --- Endpoint: Login do Cliente ---
    @PostMapping("/login")
    public ResponseEntity<?> loginCliente(@RequestBody ClienteLoginDTO loginDTO) {

        Optional<Cliente> clienteOptional = repository.findByEmail(loginDTO.getEmail());

        if (clienteOptional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Email ou senha inválidos.");
        }

        Cliente cliente = clienteOptional.get();

        if (cliente.getSenha().equals(loginDTO.getSenha())) {
            // Sucesso! Retorna um JSON
            Map<String, String> resposta = new HashMap<>();
            resposta.put("status", "success");
            resposta.put("mensagem", "Login de CLIENTE bem-sucedido!");
            resposta.put("nomeCliente", cliente.getNome());

            return ResponseEntity.ok(cliente);
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Email ou senha inválidos.");
        }
    }

    // --- Endpoint: Atualizar Perfil do Cliente (UPDATE) ---
    @PutMapping("/{id}")
    public ResponseEntity<?> atualizarCliente(@PathVariable Long id, @Valid @RequestBody ClienteRegistroDTO dto) {

        // 1. Busca o cliente no banco pelo ID que veio na URL
        return repository.findById(id).map(clienteExistente -> {

            // 2. Checa se o NOVO email já está em uso por OUTRA pessoa
            Optional<Cliente> clienteComNovoEmail = repository.findByEmail(dto.getEmail());
            if (clienteComNovoEmail.isPresent() && !clienteComNovoEmail.get().getId().equals(id)) {
                // Se o email existe E pertence a um ID diferente, bloqueia.
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Erro: Email já está em uso por outra conta.");
            }

            // 3. Atualiza os dados do cliente que achamos no banco
            //    (Reutilizamos o DTO de registro, mas ignoramos o CPF)
            clienteExistente.setNome(dto.getNome());
            clienteExistente.setEmail(dto.getEmail());
            clienteExistente.setEndereco(dto.getEndereco());

            // 4. Se o usuário mandou uma senha nova, atualiza
            //    (Se a senha veio vazia, mantém a antiga)
            if (dto.getSenha() != null && !dto.getSenha().isEmpty()) {
                clienteExistente.setSenha(dto.getSenha());
            }

            // 5. Salva as alterações no banco
            Cliente clienteAtualizado = repository.save(clienteExistente);

            // 6. Retorna o cliente com os dados novos (para o front-end)
            return ResponseEntity.ok(clienteAtualizado);

        }).orElse(ResponseEntity.notFound().build()); // Retorna 404 se o ID não existir

    }

    
}