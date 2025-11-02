package proyecto.demo.pesca_directa.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import proyecto.demo.pesca_directa.model.ProductosModel;
import proyecto.demo.pesca_directa.repository.ProductoRepository;

@Service
public class ProductosService {
    private final ProductoRepository productoRepository;

    @Autowired
    public ProductosService(ProductoRepository productoRepository) {
        this.productoRepository = productoRepository;
    }

    public List<ProductosModel> getAllProductos() {
        return productoRepository.findAll();
    }

    public List<ProductosModel> getProductosByPescadorId(String pescadorId) {
        return productoRepository.findByPescadorId(pescadorId);
    }

    public List<ProductosModel> getProductosByEstado(ProductosModel.EstadoProducto estado) {
        return productoRepository.findByEstado(estado);
    }

    public ProductosModel createProducto(ProductosModel producto) {
        return productoRepository.save(producto);
    }   

    public ProductosModel updateProducto(String id, ProductosModel productos){
        ProductosModel existeProducto = productoRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Producto no encontrado con id: " + id));
        
        productos.setId(existeProducto.getId());
        return productoRepository.save(productos);
    }
    
    public void deleteProducto(String id) {
        productoRepository.deleteById(id);
    }
}
