package br.com.pizzaria.gestor.controller;

import br.com.pizzaria.gestor.dto.LoginDTO; // <-- IMPORTE O NOVO DTO
import br.com.pizzaria.gestor.dto.UsuarioCadastroDTO;
import br.com.pizzaria.gestor.model.Usuario;
import br.com.pizzaria.gestor.repository.UsuarioRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.HashMap;
import java.util.Optional; // <-- IMPORTE O OPTIONAL

@RestController    // Avisa pro java que aqui controla requisições
@RequestMapping("/api/usuarios")  // Cria um novo endpoint com a usuarios que no caso e o adm
public class UsuarioController {

    @Autowired
    private UsuarioRepository repository; // Injeta a dependencia com o autowired de todos os metados do JPA repository
    // --- Método de Cadastro  ---
    @PostMapping
    public ResponseEntity<?> cadastrarUsuario(@Valid @RequestBody UsuarioCadastroDTO dto) {
        if (repository.findByLogin(dto.getLogin()).isPresent()) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body("Erro: Login já está em uso.");
        }
        Usuario novoUsuario = new Usuario();
        novoUsuario.setLogin(dto.getLogin());
        novoUsuario.setSenha(dto.getSenha());
        novoUsuario.setCpf(dto.getCpf());
        Usuario usuarioSalvo = repository.save(novoUsuario);
        return ResponseEntity.status(HttpStatus.CREATED).body(usuarioSalvo);
    }

    // --- NOVO MÉTODO: Endpoint de Login ---
    @PostMapping("/login")
    public ResponseEntity<?> fazerLogin(@RequestBody LoginDTO loginDTO) {

        // 1. Busca o usuário no banco pelo login
        Optional<Usuario> usuarioOptional = repository.findByLogin(loginDTO.getLogin());

        // 2. Verifica se o usuário NÃO existe
        if (usuarioOptional.isEmpty()) {
            // Retorna 401 (Não Autorizado) - é melhor que 404 por segurança
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body("Login ou senha inválidos.");
        }

        // 3. Se o usuário existe, pega ele
        Usuario usuarioDoBanco = usuarioOptional.get();

        // 4. Verifica se a senha está correta
        if (usuarioDoBanco.getSenha().equals(loginDTO.getSenha())) {

            // Login OK! Crie um objeto JSON de resposta
            Map<String, String> resposta = new HashMap<>();
            resposta.put("status", "success");
            resposta.put("mensagem", "Login bem-sucedido!");

            return ResponseEntity.ok(resposta);

        } else {

            // Senha incorreta
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body("Login ou senha inválidos.");
        }
    }
}