# Suspiros Rehab: entrega de diseño

Este documento resume la web tal como está construida y qué falta confirmar. Sirve para revisar con el equipo antes de publicar. No contiene datos internos del centro.

## 1. Mapa de la web

```
Inicio (/)
├── Qué tratamos (/que-tratamos/)      alcohol · otras drogas · papel del apoyo médico
├── El programa (/el-programa/)        plan individual · un día · 12 pasos · vuelta a casa
│     └── Proceso de ingreso           pasos numerados dentro de #plan
├── Para familias (/para-familias/)    primera consulta · valoración · seguridad · estancia
├── La casa (/la-casa/)                fotos reales y cómo se vive en ellas
├── Privacidad y cookies (/privacidad/)
└── 404 útil
```

Pendiente de añadir cuando haya datos: Aviso legal (`/aviso-legal/`) y Contacto.

## 2. Diseño de portada y de tratamientos

Capturas de la web actual, en `docs/diseno/`:

| Pantalla | Escritorio | Móvil |
|---|---|---|
| Portada | `portada-escritorio.jpg` | `portada-movil.jpg` |
| Tratamientos (Qué tratamos) | `tratamientos-escritorio.jpg` | `tratamientos-movil.jpg` |

Orden de la portada: nombre, titular, apertura prevista, introducción y dos acciones; después qué tratamos, programa, cómo empieza, familias y la casa.

## 3. Sistema básico

**Color**
| Uso | Nombre | Valor |
|---|---|---|
| Principal, cabecera, botones, bloques destacados | Verde persiana | `#304C38` |
| Bloques de apoyo | Verde oliva suave | `#DFE6D2` |
| Fondo | Blanco cal | `#FAFAF6` |
| Texto | Casi negro | `#19271D` |
| Texto secundario | Gris verdoso | `#43544A` |
| Líneas | Oliva claro | `#BCC8AE` |

Todos los pares de texto y fondo superan 6:1 de contraste.

**Tipografía**: titulares en Newsreader, peso 400, de 2,1 a 3,4 rem en h1. Texto en Figtree a 17 px con interlineado 1,7 y líneas de menos de 40 rem. Cursiva solo para la fecha de apertura y los pies de foto.

**Botones**: uno principal (verde con texto cal, 48 px de alto, esquinas de 4 px) y un enlace subrayado como acción secundaria. En bloques verdes se invierten.

**Bloques y tarjetas**: no se usan tarjetas con sombra ni iconos. La estructura la dan filas separadas por líneas finas, columnas y fondos de color que alternan por sección.

**Espacio**: 3,5 a 6,5 rem entre secciones, según la pantalla. Margen lateral de 1,25 a 3 rem. Sin animaciones salvo la apertura del menú.

## 4. Qué se ha tomado de la referencia de Despierta

Adoptado como estilo:
- Estructura clara por secciones y bloques de color.
- Mensajes cortos y directos al principio de cada bloque.
- Preguntas cortas como títulos («¿Cómo se prepara mi plan?»).

No adoptado, a propósito:
- Carrusel de portada, títulos en mayúsculas y barra con degradado: chocan con la identidad verde y con la lectura tranquila.
- Iconos lineales en cada bloque: el encargo pedía evitar iconos genéricos.
- Botón flotante de WhatsApp, formulario y teléfono: no hay canales confirmados.
- Mensajes del tipo «solo los más valientes piden ayuda» o «hay salida»: sin promesas ni presión.
- Textos e imágenes: no se ha copiado nada de la web ni de sus fotos.

## 5. Textos y datos a confirmar antes de publicar

No he podido leer suspirosrehab.com: el acceso a ese dominio está bloqueado desde el entorno de trabajo. Por eso el diseño parte de la web construida en este repositorio y de los documentos del centro, y estos puntos quedan abiertos.

**Datos que faltan**
1. [PENDIENTE: logo original en vector]. Hoy se muestra «Suspiros Rehab» en texto y un favicon verde liso provisional.
2. [PENDIENTE: canal de contacto oficial (teléfono o correo con dominio propio)]. Sin él no hay botón de contacto; cuando exista irá como único botón principal fijo en la cabecera.
3. [PENDIENTE: dominio oficial] y titularidad de Netlify, Search Console y Analytics.
4. [PENDIENTE: datos de la titular para el Aviso legal y la Política de privacidad: nombre o razón social, NIF, domicilio y correo].
5. [PENDIENTE: identificador de Google Analytics 4], si se quiere medir visitas.
6. [PENDIENTE: tratamiento (tú o usted) y colores y tipografía de la web actual, para contrastarlos con los de esta]. Hoy la web usa un tono cercano, con «tú» en las llamadas a la acción y a las familias.

**Textos que dependen de decisiones del centro**
7. [PENDIENTE: confirmar si el personal está presente 24 horas]. No se menciona.
8. [PENDIENTE: concretar las colaboraciones clínicas]. La web dice que son una intención y que se concretarán antes de la apertura.
9. [PENDIENTE: confirmar si se quieren dar plazos para visitas, llamadas y móvil]. Hoy están de forma general.
10. [PENDIENTE: acreditación o licencia]. No se menciona ninguna.
11. [PENDIENTE: confirmar la rutina diaria (horas), las actividades de fin de semana y la mención de la Oración de la Serenidad].
12. [PENDIENTE: confirmar la frase «una casa sin alcohol»].
13. [PENDIENTE: confirmar que el centro puede publicar las fotos].

**Fuera de esta fase**: formulario, mapa, dirección, nombres de personal, testimonios y blog.
