# Documentación de la API

Esta documentación está pensada para cualquier persona interesada en entender qué hace esta API de noticias, sin entrar en detalles técnicos del código.

La API gestiona noticias, usuarios, categorías, estados y perfiles. A continuación se describen los "ejercicios" (cada funcionalidad o endpoint principal), con una explicación clara del problema, su análisis (Entradas, Proceso, Salida) y una descripción paso a paso de cómo funciona desde la perspectiva de alguien que la usa.

---

## Índice

- Secciones principales (Controladores, Validaciones, Autenticación, Ajustes finales)
- Perfiles
- Estados
- Categorías
- Usuarios
- Noticias
- Autenticación
- Seguridad, validaciones y ajustes finales

---

## Cómo leer este documento

Para cada ejercicio encontrarás:
- Descripción del problema: qué resuelve la funcionalidad.
- Análisis: Entradas (qué necesita), Proceso (qué hace internamente) y Salida (qué devuelve al usuario).
- Funcionamiento paso a paso: explicación orientada a usuarios no técnicos.

---

## Secciones principales

Estas cuatro secciones ofrecen una visión práctica y no técnica de cómo está organizada y cómo funciona la API en términos generales. Están pensadas para quienes toman decisiones, revisan procesos o usan la API sin necesidad de conocer el código.

### Sección 1: Controladores y lógica de negocio

1.1 Introducción a los controladores

- Qué son: los controladores son las piezas que reciben las solicitudes del usuario y deciden qué hacer con ellas. Permiten mantener la aplicación organizada y facilitan que distintas partes del sistema trabajen de forma ordenada.

1.2 Operaciones comunes sobre datos

- Qué hacen: permiten realizar las operaciones básicas que esperamos en cualquier sistema de gestión: listar elementos, consultar uno en detalle, crear nuevos registros, actualizar los existentes y eliminarlos. También pueden realizar búsquedas y ordenar los resultados.

1.3 Cómo se organizan

- Estructura: las funcionalidades se agrupan por temas (por ejemplo: usuarios, noticias, categorías). Cada grupo se encarga de sus propias acciones y se conecta con las demás partes cuando es necesario (por ejemplo: una noticia necesita categoría y autor).

1.4 Relaciones y datos compuestos

- En qué consisten: cuando una entidad necesita información relacionada (por ejemplo, la categoría de una noticia o el perfil de un autor), la API devuelve esos datos juntos para que quien consume la información tenga contexto completo en una sola respuesta.

### Sección 2: Validación de datos de entrada

2.1 Fundamentos de la validación

- Para qué sirve: las validaciones aseguran que la información que llega tenga sentido —por ejemplo, que los campos obligatorios estén presentes, que un correo tenga formato correcto, o que un identificador realmente pertenezca a un registro existente—. Esto evita errores, datos inconsistentes y operaciones fallidas.

2.2 Herramientas de validación

- En términos prácticos: se usa una herramienta que permite definir reglas para cada campo (obligatorio, longitud mínima/máxima, formato, etc.) y verificar automáticamente las solicitudes antes de procesarlas. Si los datos no cumplen las reglas, la API responde con un mensaje claro sobre qué corregir.

2.3 Opciones y funciones principales (explicación no técnica)

- Reglas típicas: comprobar que un campo no esté vacío, que un texto tenga cierta longitud, que un correo sea válido, o que una referencia exista en el sistema.

2.4 Cómo se aplica en la práctica

1. Definir las reglas para cada tipo de solicitud (crear usuario, publicar noticia, etc.).
2. Revisar automáticamente los datos al recibir la solicitud.
3. Si hay errores, devolver una respuesta clara indicando qué campos fallaron y por qué.
4. Si todo está bien, proceder con la operación solicitada.

### Sección 3: Autenticación y autorización

3.1 Conceptos: autenticación vs autorización

- Autenticación: comprobar la identidad de quien solicita (por ejemplo, mediante usuario y contraseña).
- Autorización: decidir qué puede hacer esa persona una vez identificada (por ejemplo, distinguir usuarios comunes de administradores).

3.2 Uso de tokens para mantener sesiones seguras

- Idea general: cuando alguien inicia sesión correctamente, la API entrega una credencial temporal (token) que la persona debe enviar en las siguientes solicitudes para demostrar que está autenticada. Esa credencial tiene tiempo de validez.

3.3 Flujo básico de registro y acceso

1. Un usuario se registra proporcionando sus datos.
2. Para iniciar sesión, el usuario envía sus credenciales; si son correctas, recibe el token.
3. Ese token se incluye en las solicitudes a rutas protegidas; la API lo verifica antes de permitir la acción.

3.4 Protección de rutas y permisos

- Algunas rutas están abiertas para cualquier persona; otras requieren que el usuario esté autenticado; y unas pocas están reservadas a usuarios con permisos especiales (administradores). Antes de ejecutar la acción solicitada, la API comprueba que la credencial sea válida y si el usuario tiene el permiso necesario.

### Sección 4: Despliegue y ajustes finales

4.1 Configuración de acceso desde otros orígenes (CORS)

- Por qué importa: si una página o aplicación que vive en otra dirección necesita usar la API, hay que permitir ese acceso de forma controlada. De lo contrario, navegadores y clientes lo impedirían por seguridad.

4.2 Manejo de cargas y tamaño de peticiones

- Qué considerar: cuando se permiten enviar elementos grandes (por ejemplo, imágenes codificadas), hay que ajustar límites para que la API acepte esos tamaños sin comprometer la estabilidad.

4.3 Variables de entorno y configuraciones sensibles

- Qué son y por qué se usan: datos como credenciales, puertos o direcciones no deben estar visibles públicamente. Se guardan en lugar seguro fuera del contenido público de la aplicación y se cargan en el entorno cuando la aplicación arranca.

4.4 Buenas prácticas para producción

- Revisar permisos y accesos antes de publicar.
- Asegurar que las copias de seguridad y la base de datos estén configuradas.
- Monitorizar el uso y errores para detectar problemas temprano.

---

---

## Perfiles

Descripción del problema
- Permitir gestionar los roles o perfiles disponibles en el sistema (por ejemplo: Administrador, Contribuidor). Estos perfiles ayudan a clasificar usuarios y controlar permisos.

Análisis
- Entradas: solicitudes para listar, crear, actualizar o eliminar un perfil; normalmente incluyen el nombre del perfil.
- Proceso: el sistema valida la información, guarda o modifica el registro en la base de datos y mantiene un historial mínimo de cambios.
- Salida: confirmación de la operación y, cuando corresponde, datos del perfil solicitado o actualizado.

Funcionamiento paso a paso (no técnico)
1. Un usuario o sistema solicita ver la lista de perfiles o información de uno en particular.
2. La API recupera los perfiles registrados y los devuelve en un formato claro y ordenado.
3. Si se quiere crear o editar un perfil, se envía el nombre del perfil. La API comprueba que el nombre cumple las reglas (por ejemplo, no estar vacío) y luego crea o actualiza el registro.
4. Si se elimina un perfil, la API marca esa entrada como eliminada o la elimina según las reglas internas y confirma la acción.

---

## Estados

Descripción del problema
- Gestionar entidades llamadas "estados" que representan ubicaciones o categorías regionales donde pueden ocurrir noticias (por ejemplo, una provincia o entidad). Permiten asociar noticias a una ubicación.

Análisis
- Entradas: nombre y abreviación del estado; en actualizaciones se pueden enviar campos opcionales.
- Proceso: validación de datos (por ejemplo, que el nombre no esté vacío y sea único), creación/actualización en la base de datos y registro de información de auditoría.
- Salida: confirmación de la operación y/o datos del estado solicitado.

Funcionamiento paso a paso (no técnico)
1. Solicitas la lista de estados activos o los detalles de uno en particular.
2. Para crear un estado, envías su nombre y abreviación. La API verifica que el nombre no existe ya y que los campos cumplen las reglas.
3. Al actualizar, puedes cambiar nombre o abreviación; la API valida y aplica los cambios.
4. Al eliminar, la API realiza una eliminación suave: marca el estado como inactivo y registra cuándo y quién realizó la baja.

---

## Categorías

Descripción del problema
- Permitir clasificar las noticias por temas (por ejemplo: Tecnología, Salud). Las categorías facilitan buscar y filtrar noticias.

Análisis
- Entradas: nombre de la categoría, descripción (y opcionalmente estado activo).
- Proceso: comprobación de que el nombre no existe, validación de longitudes y formatos, y almacenamiento en la base de datos.
- Salida: confirmación de creación/actualización/eliminación y, cuando se pide, la lista o el detalle de una categoría.

Funcionamiento paso a paso (no técnico)
1. Pides la lista de categorías o el detalle de una categoría específica.
2. Para crear una categoría, envías su nombre y descripción; la API verifica que el nombre no esté ya registrado y que la descripción tenga el largo adecuado.
3. Al actualizar, se permiten cambios en nombre, descripción y estado activo; la API valida y guarda los cambios.
4. Eliminar una categoría la marca como inactiva (soft delete) y confirma la acción.

Nota de permisos
- Crear, actualizar o eliminar categorías requiere permisos de administrador. Esto significa que solo usuarios con un perfil especial pueden realizar esas acciones.

---

## Usuarios

Descripción del problema
- Gestionar las cuentas de las personas que usan la plataforma: su información personal básica (nombre, apellidos, correo, nick), su perfil (rol) y su estado activo.

Análisis
- Entradas: al crear un usuario se requiere su nombre, apellidos, nick, correo, contraseña y el id del perfil. Para actualizar se permiten campos opcionales.
- Proceso: validar que el correo no esté en uso, que la contraseña cumpla la longitud mínima y que el perfil exista; almacenar el usuario y devolver sus datos (sin la contraseña en la respuesta cuando corresponde).
- Salida: confirmación de creación/actualización/eliminación y datos del usuario solicitado.

Funcionamiento paso a paso (no técnico)
1. Para obtener la lista de usuarios o un usuario en particular, la API devuelve la información pública registrada y, cuando corresponde, el perfil asociado.
2. Para crear una cuenta, se envían los datos solicitados. La API verifica que el correo no esté repetido y que los campos cumplan las reglas. Si todo está correcto, crea la cuenta y devuelve los datos del usuario.
3. Para actualizar, se envían los campos a cambiar; la API valida y aplica los cambios.
4. Para eliminar, la API realiza una eliminación suave (marca al usuario como inactivo) y confirma la acción.

---

## Noticias

Descripción del problema
- Gestionar noticias: creación, consulta, actualización y eliminación. Cada noticia se relaciona con una categoría, un estado (ubicación) y un usuario autor.

Análisis
- Entradas: al crear o actualizar una noticia se requieren: categoría, estado, usuario autor, título, fecha de publicación, descripción y una imagen (codificada en Base64).
- Proceso: validar que las referencias (categoría, estado, usuario) existan y estén activas; asegurarse de que campos como título y descripción cumplan longitudes mínimas; almacenar la noticia con campos de auditoría y devolver la noticia con sus relaciones (categoría, estado, usuario y el perfil del usuario).
- Salida: confirmación y los datos completos de la noticia, incluidos los objetos relacionados para facilitar su lectura.

Funcionamiento paso a paso (no técnico)
1. Consultar noticias: pides la lista de noticias o una noticia concreta; la API devuelve la información de cada noticia junto con su categoría, estado y usuario autor (y el perfil del autor).
2. Crear una noticia: envías la información requerida. Antes de aceptar la noticia, la API verifica que la categoría, estado y usuario existen y están activos. También comprueba que la imagen esté correctamente codificada si se envía en Base64.
3. Actualizar: envías los cambios; la API valida los datos y actualiza la noticia, registrando quién modificó y cuándo.
4. Eliminar: la API aplica una eliminación suave (marca la noticia como inactiva) y registra la fecha y el usuario que realizó la baja.

Filtros útiles
- Puedes obtener noticias por categoría o por estado usando rutas específicas que devuelven solo las noticias que coinciden con ese criterio.

Permisos
- Crear, actualizar y eliminar noticias requiere que el usuario esté autenticado; algunas acciones también permiten que un administrador o cualquier usuario autenticado las realice según la ruta.

---

## Autenticación

Descripción del problema
- Proteger las operaciones que deben realizar únicamente usuarios identificados y, en algunos casos, usuarios con rol administrador.

Análisis
- Entradas: en el proceso de login se requiere correo y contraseña. Luego, las solicitudes protegidas deben incluir un token de seguridad en el encabezado "Authorization".
- Proceso: la API compara las credenciales con las registradas y, si son correctas, entrega un token (válido por un tiempo limitado). Para proteger rutas, la API verifica el token y el perfil del usuario (si se requiere administrador).
- Salida: al iniciar sesión se entrega un token; en las llamadas protegidas la salida es la respuesta habitual si el token es válido, o un mensaje de error si no lo es.

Funcionamiento paso a paso (no técnico)
1. Login: el usuario envía correo y contraseña. Si coinciden con una cuenta activa, la API genera un token y se lo devuelve. Ese token permite realizar acciones protegidas durante su vigencia.
2. Uso del token: en las llamadas a endpoints protegidos, el cliente incluye el token en el encabezado "Authorization" con el formato "Bearer <token>".
3. Verificación: la API revisa el token y, si es válido, permite realizar la acción. Para rutas que requieren administrador, además se verifica que el perfil del usuario tenga privilegios elevados.
4. Expiración: cuando el token vence, el usuario debe autenticarse de nuevo para obtener uno nuevo.

---

## Seguridad, validaciones y ajustes finales

Breve resumen accesible
- Validaciones: la API comprueba que los datos enviados cumplan reglas básicas (campos obligatorios, tipos correctos, longitudes, formato de email, que IDs referencien a entidades existentes). Esto evita errores y datos inconsistentes.
- Autenticación: se usa un token que el cliente debe enviar en cada petición protegida; solo usuarios autenticados pueden crear/editar/eliminar recursos según sus permisos.
- Permisos: algunas acciones (por ejemplo, manejar categorías) están restringidas solo a administradores.
- Eliminaciones suaves: en la mayoría de los casos, cuando se "elimina" un registro, se marca como inactivo en lugar de borrarlo físicamente. Esto permite mantener integridad histórica.
- Configuraciones finales: la API está preparada para manejar cargas moderadas de datos (soporta cuerpos de petición de cierto tamaño), usa variables de entorno para credenciales y tiene CORS habilitado para que clientes de otros orígenes puedan usarla.


Buenas prácticas para usar esta API
- Siempre valida localmente que envías los campos obligatorios antes de realizar una petición.
- Conserva el token en un lugar seguro y renueva la sesión cuando el token expire.
- Usa las rutas de filtrado (por categoría/estado) para reducir la cantidad de datos que recibes.

---

## Glosario breve
- Endpoint: dirección a la que se envía una petición para realizar una acción (por ejemplo: obtener una lista de noticias).
- Token: credencial temporal que identifica a un usuario sin enviar la contraseña en cada petición.
- Soft delete / Eliminación suave: marcar un registro como inactivo en lugar de borrarlo definitivamente.

---

## Cierre

Esta documentación describe de forma clara y accesible las principales funcionalidades de la API de noticias. Si desea que genere una versión más técnica con ejemplos de petición/respuesta o un README orientado a desarrolladores, puedo hacerlo en una segunda entrega.
