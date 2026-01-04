package br.com.pizzaria.gestor.dto;

import org.hibernate.validator.constraints.br.CPF; // <-- Importe este!
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class UsuarioCadastroDTO {

    @NotBlank(message = "O login é obrigatório")
    private String login;

    @NotBlank(message = "A senha é obrigatória")
    private String senha;

    @CPF(message = "CPF inválido") // <-- A validação mágica!
    @NotBlank(message = "O CPF é obrigatório")
    private String cpf;

    public String getLogin() {
        return login;
    }

    public void setLogin(String login) {
        this.login = login;
    }

    public String getSenha() {
        return senha;
    }

    public void setSenha(String senha) {
        this.senha = senha;
    }

    public String getCpf() {
        return cpf;
    }

    public void setCpf(String cpf) {
        this.cpf = cpf;
    }
}