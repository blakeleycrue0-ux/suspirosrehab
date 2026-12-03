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

**Bloques**: sin tarjetas con sombra ni iconos. La estructura la dan filas separadas por líneas finas, columnas y fondos de color que alternan por sección.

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

**Datos que faltan (la web los necesita)**
1. Logo original en vector. Hoy se muestra solo «Suspiros Rehab» en texto y un favicon verde liso provisional.
2. Canal de contacto oficial (teléfono o correo con dominio propio). Sin él no hay botón de contacto. Cuando exista, irá como único botón principal fijo en la cabecera.
3. Dominio oficial y titularidad de los servicios (Netlify, Search Console, Analytics).
4. Datos de la titular para el Aviso legal y la Política de privacidad: nombre o razón social, NIF, domicilio y correo.
5. Identificador de Google Analytics 4, si se quiere medir visitas.

**Textos que dependen de decisiones del centro**
6. Personal 24 horas: no se menciona. Solo se publicará si la titular lo confirma como compromiso.
7. Colaboraciones clínicas: la web dice que son una intención y que se concretarán antes de la apertura. Revisar si se puede decir algo más.
8. Visitas, llamadas y móvil: están explicados de forma general. Confirmar si se quiere dar plazos.
9. Acreditación o licencia: no se menciona ninguna. No añadir hasta confirmarla.
10. Rutina diaria (horas de la página El programa), actividades de fin de semana (paseos, barbacoa, playa y paseos a caballo) y mención de la Oración de la Serenidad: confirmar que reflejan lo previsto.
11. Frase «una casa sin alcohol»: confirmar la norma.
12. Fotos: confirmar que el centro tiene derecho a publicarlas.

**Fuera de esta fase**: testimonios y blog (no se incluyen), formulario de contacto (si se añade, sin datos de salud ni de consumo).
