package proyecto.demo.pesca_directa.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import proyecto.demo.pesca_directa.model.UsuariosModel;
import proyecto.demo.pesca_directa.repository.UsuariosRepository;

@Configuration
public class CorsConfig  {

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        //Cambia el origen a tu frontend
                        .allowedOrigins("*")
                        .allowedMethods("GET", "POST", "PUT", "DELETE")
                        .allowedHeaders("*")
                        // Permitir credenciales (cookies, autenticación HTTP)
                        .allowCredentials(false);
            }
        };
    }
    
    @Component
    public class DataLoader implements CommandLineRunner {

        private final UsuariosRepository usuariosRepository;

        public DataLoader(UsuariosRepository usuariosRepository) {
            this.usuariosRepository = usuariosRepository;
        }

        @Override
        public void run(String... args) throws Exception {
            String adminCorreo = "admin@local.test";
            if (!usuariosRepository.existsByCorreo(adminCorreo)) {
                UsuariosModel admin = new UsuariosModel();
                admin.setNombre("Admin Test");
                admin.setCorreo(adminCorreo);
                admin.setPassword("admin123"); // cambiar/encriptar según corresponda
                admin.setRol("ADMIN");
                admin.setTelefono("0000000000");
                admin.setUbicacion("Local");

                usuariosRepository.save(admin);
                System.out.println("Usuario admin creado: " + adminCorreo + " / admin123");
            } else {
                System.out.println("Usuario admin ya existe: " + adminCorreo);
            }
        }
    }
}
