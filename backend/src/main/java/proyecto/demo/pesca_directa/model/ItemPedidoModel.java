package proyecto.demo.pesca_directa.model;

import org.springframework.data.mongodb.core.mapping.DBRef;

public class ItemPedidoModel {
    @DBRef
    private ProductosModel producto;
    private Integer cantidad;
    private Double precioUnitario;
    private Double subtotal;

    public ItemPedidoModel() {
    }

    public ItemPedidoModel(ProductosModel producto, Integer cantidad) {
        this.producto = producto;
        this.cantidad = cantidad;
        this.precioUnitario = producto.getPrecio();
        this.subtotal = precioUnitario * cantidad;
    }

    public ProductosModel getProducto() {
        return producto;
    }

    public void setProducto(ProductosModel producto) {
        this.producto = producto;
    }

    public Integer getCantidad() {
        return cantidad;
    }

    public void setCantidad(Integer cantidad) {
        this.cantidad = cantidad;
    }

    public Double getPrecioUnitario() {
        return precioUnitario;
    }

    public void setPrecioUnitario(Double precioUnitario) {
        this.precioUnitario = precioUnitario;
    }

    public Double getSubtotal() {
        return subtotal;
    }

    public void setSubtotal(Double subtotal) {
        this.subtotal = subtotal;
    }

}