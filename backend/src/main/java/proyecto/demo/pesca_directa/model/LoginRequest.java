package proyecto.demo.pesca_directa.model;

public class LoginRequest {
    private String correo;
    private String password;
    private String rol;

    public LoginRequest() {
    }

    public LoginRequest(String correo, String password, String rol) {
        this.correo = correo;
        this.password = password;
        this.rol = rol;
    }

    public String getCorreo() {
        return correo;
    }

    public void setCorreo(String correo) {
        this.correo = correo;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getRol() {
        return rol;
    }

    public void setRol(String rol) {
        this.rol = rol;
    }
}
