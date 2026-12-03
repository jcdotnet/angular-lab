
**Resultado:** estructura inicial organizada por funcionalidad.

### 3. Definir los modelos del protocolo

Crear los tipos TypeScript que representen los mensajes intercambiados
con el backend.

El cliente JavaScript existente utiliza estos tipos:

-   `join`: un usuario se incorpora.
-   `chat`: un usuario envía un mensaje.
-   `leave`: un usuario abandona el chat.

Ejemplos del formato JSON utilizado:

**Join**

``` json
{
  "type": "join",
  "payload": {
    "username": "User-123"
  }
}
```

**Chat**

``` json
{
  "type": "chat",
  "payload": {
    "username": "User-123",
    "message": "Hello!"
  }
}
```

**Leave**

``` json
{
  "type": "leave",
  "payload": {
    "username": "User-123"
  }
}
```

Pasos:

1.  Revisar el formato de los mensajes en el cliente JavaScript y en el
    backend.
2.  Crear los tipos e interfaces necesarios en `features/chat/models`.
3.  Representar los diferentes mensajes mediante tipos discriminados por
    `type`, si encaja con el protocolo confirmado.
4.  Diferenciar los mensajes que enviamos de los que recibimos solo si
    sus estructuras lo requieren.

**Resultado:** contratos TypeScript que describen el protocolo
existente. No modificaremos el protocolo del backend en esta primera
versión.

### 4. Implementar `chat.service.ts`

Crear el servicio en:

``` text
src/app/features/chat/services/chat.service.ts
```

Pasos:

1.  Declarar el servicio con `@Injectable`.
2.  Configurar el endpoint WebSocket utilizado por el backend.
3.  Implementar el método para abrir la conexión.
4.  Gestionar los eventos nativos del socket: `open`, `message`, `error`
    y `close`.
5.  Implementar el envío de mensajes JSON.
6.  Implementar las operaciones de incorporación (`join`), chat (`chat`)
    y salida (`leave`).
7.  Exponer los eventos recibidos mediante RxJS para que los componentes
    puedan consumirlos.
8.  Gestionar el cierre y la limpieza de la conexión.
9.  Evitar envíos cuando la conexión no esté abierta.

Endpoint que utiliza el cliente original:

``` text
wss://localhost:7256/api/chat/ws
```

Se comprobará que coincide con la configuración actual del backend.

**Resultado:** servicio responsable de la comunicación WebSocket, sin
lógica de presentación.

### 5. Crear los componentes de la funcionalidad de chat

Crear los componentes cuando vayamos a implementarlos:

**Chat**

Componente que coordina la pantalla, el nombre de usuario, la conexión y
los componentes que forman el chat.

**MessageList**

Muestra los mensajes de chat y los mensajes informativos de
incorporación y salida.

**MessageInput**

Permite escribir y enviar mensajes, tanto mediante el botón como
pulsando Enter.

**ConnectedUsers**

Muestra la lista local de usuarios conocidos por el cliente.

Pasos:

1.  Crear cada componente como standalone.
2.  Definir su responsabilidad y los datos que recibe.
3.  Evitar que los componentes gestionen directamente el objeto
    `WebSocket`.
4.  Mantener la comunicación con el backend en `ChatService`.
5.  Utilizar `input()` y `output()` cuando sean adecuados para la
    comunicación entre componentes.

**Resultado:** interfaz dividida en componentes con responsabilidades
claras.

### 6. Conectar los componentes con `ChatService`

Pasos:

1.  Inyectar `ChatService` en el componente que coordina el chat.
2.  Conectar los controles de la interfaz con los métodos del servicio.
3.  Mostrar los mensajes recibidos.
4.  Actualizar la lista local de usuarios ante eventos `join` y `leave`.
5.  Reflejar en la interfaz los estados de conexión y desconexión.
6.  Deshabilitar los controles cuando la operación no esté disponible.
7.  Gestionar los errores que se produzcan durante la comunicación.
8.  Revisar la gestión de suscripciones y la limpieza de recursos.

RxJS se utilizará para los flujos de eventos asíncronos. Angular Signals
podrá utilizarse para el estado de interfaz si aporta una ventaja clara.
No es necesario utilizar ambos mecanismos indiscriminadamente.

**Resultado:** aplicación conectada al backend y funcional desde la
interfaz Angular.

### 7. Aplicar estilos SCSS y adaptar la interfaz

Pasos:

1.  Trasladar la distribución general del cliente JavaScript original.
2.  Estilizar el área de conversación, el encabezado y el campo de
    envío.
3.  Estilizar la lista de usuarios.
4.  Diferenciar visualmente mensajes de chat y mensajes informativos.
5.  Mostrar de forma clara el estado de conexión.
6.  Adaptar la distribución a pantallas pequeñas.
7.  Revisar accesibilidad básica, etiquetas, foco y navegación por
    teclado.

**Resultado:** interfaz completa y adaptable.

### 8. Revisar el comportamiento y los casos límite

Comprobar el funcionamiento de la aplicación con el backend y varios
clientes conectados.

-   Conexión y desconexión.
-   Envío y recepción de mensajes.
-   Incorporación y salida de usuarios.
-   Reconexión después de una desconexión.
-   Backend no disponible.
-   Errores durante el envío o la recepción.
-   Mensajes vacíos.
-   Nombres de usuario repetidos.
-   Limpieza de recursos al abandonar la aplicación.

**Limitación conocida del backend:** el servidor se describe en el
cliente original como un relay sin estado. No proporciona una lista
inicial y autoritativa de usuarios conectados. Por tanto, cada cliente
solo conoce los eventos de incorporación y salida que recibe mientras
está conectado. La lista de usuarios es local e incompleta.

**Resultado:** comportamiento revisado y limitaciones identificadas.

### 9. Revisión final y documentación

1.  Revisar la estructura feature-based y las responsabilidades de cada
    elemento.
2.  Eliminar código redundante y abstracciones innecesarias.
3.  Revisar el tipado TypeScript y el tratamiento de errores.
4.  Revisar suscripciones y limpieza de recursos.
5.  Confirmar que la aplicación se ejecuta desde cero siguiendo las
    instrucciones.
6.  Documentar la configuración necesaria del backend.
7.  Documentar cómo ejecutar el cliente y el servidor.
8.  Anotar las limitaciones conocidas del protocolo.

**Resultado:** proyecto terminado y documentado.

------------------------------------------------------------------------

## Criterio de desarrollo

Avanzaremos de forma incremental y trabajaremos directamente sobre la
aplicación. En cada paso:

1.  Explicaremos qué vamos a hacer y por qué.
2.  Indicaremos qué archivo crear o modificar y dónde.
3.  Escribiremos el código necesario para ese paso, sin generar toda la
    aplicación de golpe.
4.  Explicaremos los conceptos de Angular, TypeScript y RxJS que
    aparezcan.
5.  Ejecutaremos la aplicación y comprobaremos el resultado cuando
    corresponda.
6.  Continuaremos cuando el paso esté entendido y funcione.

La prioridad es aprender las decisiones de arquitectura y las
herramientas de Angular mientras construimos una aplicación real.
