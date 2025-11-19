package proyecto.demo.pesca_directa.dto;

public class DTO_LoginRequest {
    private String correo;
    private String password;
    
    public DTO_LoginRequest() {
    }
    
    public DTO_LoginRequest(String correo, String password) {
        this.correo = correo;
        this.password = password;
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
}