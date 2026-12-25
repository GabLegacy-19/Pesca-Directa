# Pesca Directa

> Plataforma digital diseñada para conectar directamente a personas dedicadas a la pesca con compradores, reduciendo intermediarios y facilitando una comercialización transparente.

## Índice

- [Descripción general](#descripción-general)
- [Propuesta de valor e innovación](#propuesta-de-valor-e-innovación)
- [Funcionalidades](#funcionalidades)
- [Cómo funciona](#cómo-funciona)
- [Arquitectura y descripción técnica](#arquitectura-y-descripción-técnica)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Complejidad técnica](#complejidad-técnica)
- [Seguridad y privacidad](#seguridad-y-privacidad)
- [Ejecución del proyecto](#ejecución-del-proyecto)
- [Estado y próximos pasos](#estado-y-próximos-pasos)

## Descripción general

**Pesca Directa** es una aplicación orientada a digitalizar el proceso de venta y compra de productos pesqueros. Su objetivo es acercar a productores y compradores sin obligar a realizar toda la gestión por canales tradicionales, como llamadas aisladas, intermediarios o acuerdos informales.

La aplicación busca convertir una operación fragmentada en un flujo más claro: publicar disponibilidad, mostrar información relevante del producto, facilitar el descubrimiento de ofertas y dar seguimiento a una transacción.

> **Nota:** esta documentación describe el alcance funcional propuesto a partir del nombre y propósito del proyecto. Los detalles exactos de módulos, dependencias y servicios deben verificarse con el código fuente de la versión que se distribuya.

## Propuesta de valor e innovación

### Problema que aborda

Los mercados pesqueros pueden sufrir problemas de falta de trazabilidad, acceso limitado a compradores, dependencia de intermediarios y dificultad para comparar disponibilidad, precios o características de una oferta.

### Solución propuesta

Pesca Directa introduce un canal centralizado en el que:

- Las personas que pescan pueden presentar sus productos de forma visible.
- Los compradores pueden explorar ofertas con mayor facilidad.
- La información puede mantenerse organizada y consultable.
- El proceso puede ser registrado y seguido de manera más consistente.
- Se reduce la dependencia de intermediarios entre ambas partes.

### Por qué es innovador

El valor innovador no reside únicamente en publicar anuncios, sino en combinar varios elementos relacionados con el comercio pesquero:

1. **Desintermediación:** acerca la oferta y la demanda.
2. **Organización de la información:** facilita consultar disponibilidad y datos relevantes.
3. **Centralización:** reúne la operación en una sola experiencia digital.
4. **Escalabilidad:** permite incorporar filtros, zonas, métodos de envío, métodos de pago y trazabilidad.
5. **Adaptabilidad:** puede evolucionar desde un catálogo local hasta una red regional o nacional.

## Funcionalidades

Las siguientes áreas representan una descripción funcional completa y ampliable:

- Registro e inicio de sesión de usuarios.
- Perfiles diferenciados para vendedores y compradores.
- Publicación de productos pesqueros.
- Consulta de inventario disponible.
- Información de especie, cantidad, presentación, precio y ubicación.
- Imágenes y descripción de las ofertas.
- Búsqueda y filtrado de productos.
- Creación y gestión de pedidos o reservas.
- Comunicación entre comprador y vendedor.
- Historial de transacciones.
- Panel administrativo para supervisar usuarios, publicaciones y reportes.

Las funciones disponibles en una instalación concreta pueden variar según la fase de desarrollo del proyecto.

## Cómo funciona

### Flujo general

```text
Usuario
  │
  ├── inicia sesión o crea una cuenta
  │
  ├── consulta o publica productos
  │
  ├── selecciona una oferta y revisa sus datos
  │
  ├── inicia una compra, reserva o solicitud
  │
  ├── vendedor confirma o rechaza la operación
  │
  └── ambos partes completan y registran el intercambio
```

### Para vendedores

1. Crear una cuenta o acceder al perfil existente.
2. Registrar los datos del producto o lote.
3. Indicar cantidad, precio, ubicación y condiciones relevantes.
4. Publicar la oferta.
5. Gestionar consultas y solicitudes recibidas.
6. Confirmar la operación y actualizar el estado o disponibilidad.

### Para compradores

1. Crear una cuenta o navegar por las ofertas disponibles.
2. Buscar productos por nombre, tipo, ubicación u otros filtros.
3. Revisar la información publicada.
4. Contactar al vendedor o crear una solicitud.
5. Confirmar el acuerdo mediante el mecanismo disponible en la aplicación.
6. Consultar el estado e historial de la operación.

## Arquitectura y descripción técnica

Una aplicación de este tipo puede organizarse mediante una arquitectura por capas:

```text
┌──────────────────────────┐
│        Interfaz          │
│  Web o aplicación móvil  │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│       API o backend      │
│ Autenticación, validación│
│ pedidos y catálogo       │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│  Persistencia de datos   │
│  Usuarios y productos    │
│  Pedidos y relaciones    │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│ Servicios auxiliares     │
│ Archivos, notificaciones │
│ y proveedor externo      │
└──────────────────────────┘

```

### Modelo conceptual de datos

- **Usuario:** identidad, datos de contacto y rol.
- **Perfil:** información pública y datos comerciales.
- **Producto:** especie, descripción, cantidad, precio y estado.
- **Publicación:** relación entre producto, vendedor y disponibilidad.
- **Pedido o solicitud:** cantidades, usuario comprador, vendedor y estado.
- **Mensaje:** comunicación relacionada con una oferta o operación.
- **Transacción:** registro final, importes, fecha y estado.

### Decisiones técnicas esperadas

- Separación entre interfaz, lógica de negocio y persistencia.
- Validación tanto en el cliente como en el servidor.
- Identificadores únicos para usuarios, ofertas y operaciones.
- Manejo de estados para representar el ciclo de vida de una publicación o pedido.
- Consultas indexadas para búsquedas frecuentes.
- Gestión centralizada de errores y respuestas de API.
- Preparación para escalado mediante servicios independientes.

## Tecnologías utilizadas

La tecnología efectiva utilizada debe tomarse del manifiesto y las dependencias del repositorio. Hasta verificar el código fuente, no se debe asumir una pila tecnológica concreta.

Las tecnologías candidatas o componentes habituales de una implementación podrían incluir:

- **Frontend:** HTML, CSS y JavaScript o framework web moderno.
- **Backend:** API REST o GraphQL.
- **Base de datos:** sistema relacional o documental.
- **Autenticación:** cuentas locales y/o proveedor externo.
- **Almacenamiento:** sistema local o almacenamiento de objetos para imágenes.
- **Desarrollo:** control de versiones con Git y servicios de integración continua.
- **Despliegue:** servidor web, contenedor o plataforma en la nube.

## Complejidad técnica

La complejidad principal no está únicamente en mostrar publicaciones, sino en mantener coherencia entre varios dominios.

### Complejidad funcional

- Coordinación de usuarios con roles diferentes.
- Estados y reglas de compra o reserva.
- Validación de datos comerciales.
- Prevención de publicaciones duplicadas o inconsistentes.
- Registro de cambios y disponibilidad.

### Complejidad de datos

- Relaciones entre vendedores, compradores, productos y pedidos.
- Integridad referencial y consistencia en operaciones concurrentes.
- Filtrado eficiente según ubicación, precio o categoría.
- Gestión de imágenes y metadatos.
- Conservación de historial sin eliminar información relevante.

### Complejidad de infraestructura

- Manejo seguro de sesiones.
- Configuración de entornos de desarrollo y producción.
- Copias de seguridad y recuperación.
- Monitoreo de errores y rendimiento.
- Escalado ante crecimiento de usuarios y publicaciones.

## Seguridad y privacidad

Se deben aplicar como mínimo las siguientes medidas:

- Contraseñas almacenadas mediante algoritmos seguros de hash.
- Autorización basada en permisos y propiedad del recurso.
- Protección contra inyección SQL/NoSQL y entrada maliciosa.
- Validación estricta en cada operación sensible.
- Uso de HTTPS en despliegues públicos.
- Acceso restringido a datos personales.
- Configuración de secretos fuera del código fuente.
- Política de eliminación o conservación de datos conforme a la privacidad aplicable.

## Ejecución del proyecto

Los comandos exactos dependerán del entorno, las herramientas y los archivos de configuración incluidos en el repositorio.

Antes de ejecutar la aplicación, se deberá configurar:

1. Las dependencias del proyecto.
2. Las variables de entorno necesarias.
3. La conexión a la base de datos.
4. Los puertos y URL de los servicios.
5. El almacenamiento de archivos, si existe.

Ejemplo conceptual:

```bash
git clone <URL-DEL-REPOSITORIO>
cd Pesca-Directa
# Instalar dependencias según la pila tecnológica del proyecto
# Configurar las variables de entorno
# Ejecutar migraciones o inicialización de datos, si aplica
# Iniciar el servidor y/o la interfaz
```

## Estado y próximos pasos

Las mejoras recomendadas para evolucionar la aplicación son:

- Integrar pagos seguros y conciliación de operaciones.
- Incorporar geolocalización y cálculo de zonas de entrega.
- Añadir trazabilidad del producto desde la captura hasta la venta.
- Implementar certificaciones, fechas de captura y control sanitario.
- Crear calificaciones y reputación verificadas.
- Incorporar notificaciones automáticas.
- Añadir métricas de oferta, demanda y ventas.
- Implementar pruebas unitarias, de integración y de extremo a extremo.
- Definir automatización de despliegue y monitorización.

## Derechos de autor y licencia

Este proyecto está bajo la Licencia MIT - mira el archivo [LICENSE](LICENSE) para más detalles.