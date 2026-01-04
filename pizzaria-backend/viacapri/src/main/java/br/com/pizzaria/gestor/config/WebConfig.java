package br.com.pizzaria.gestor.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
/*
INSERT INTO usuario (ID, CPF, LOGIN, SENHA) VALUES (7, '690879.40084', 'admin', '123'); */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**") // Libera apenas seus endpoints /api
                .allowedOrigins("http://localhost:4200") // A porta do Angular
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true);
    }
}