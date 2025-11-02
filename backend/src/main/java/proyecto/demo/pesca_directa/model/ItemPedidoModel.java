package proyecto.demo.pesca_directa.model;

import org.springframework.data.mongodb.core.mapping.DBRef;

public class ItemPedidoModel {
    @DBRef
    private ProductosModel producto;
    private Double cantidadKg;
    private Double subtotal;
    
    public ItemPedidoModel(ProductosModel producto, Double cantidadKg, Double subtotal) {
        this.producto = producto;
        this.cantidadKg = cantidadKg;
        this.subtotal = subtotal;
    }

    public ProductosModel getProducto() {
        return producto;
    }

    public void setProducto(ProductosModel producto) {
        this.producto = producto;
    }

    public Double getCantidadKg() {
        return cantidadKg;
    }

    public void setCantidadKg(Double cantidadKg) {
        this.cantidadKg = cantidadKg;
    }

    public Double getSubtotal() {
        return subtotal;
    }

    public void setSubtotal(Double subtotal) {
        this.subtotal = subtotal;
    }

}