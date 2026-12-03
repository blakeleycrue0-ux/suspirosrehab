# Suspiros Rehab: entrega de diseño

Resumen de la web tal como está construida y de lo que falta confirmar. No contiene datos internos del centro.

## 1. Mapa de la web

```
Inicio (/)                         portada con 5 mensajes · antes de nada · qué tratamos · programa · así empieza · familias · la casa
├── Qué tratamos (/que-tratamos/)
├── El programa (/el-programa/)    plan individual (proceso en pasos) · un día · 12 pasos · vuelta a casa
├── Para familias (/para-familias/)
├── La casa (/la-casa/)
├── Contacto (/contacto/)          botón de la cabecera; hoy explica la apertura prevista
├── Privacidad y cookies (/privacidad/)
└── 404 útil
```

Pendiente: Aviso legal (`/aviso-legal/`).

## 2. Diseño de portada y de tratamientos

Capturas en `docs/diseno/`: `portada-escritorio.jpg`, `portada-movil.jpg`, `tratamientos-escritorio.jpg`, `tratamientos-movil.jpg`.

- **Cabecera:** nombre a la izquierda; a la derecha, botón «Contacto» (redondeado) y botón «Menú» con icono. Sobre la portada es transparente y pasa a blanca al bajar. El menú abre una pantalla completa azul noche con enlaces grandes. En el resto de páginas es blanca y fija.
- **Portada:** cinco mensajes a pantalla completa, cada uno con su fotografía, centrados y con animación de aparición (título y frase entran en secuencia y la foto se acerca despacio). Avanzan solos cada 8 segundos y se pasan a mano (deslizando en móvil; flechas del teclado o flechas discretas en ordenador). Sin botones, sin puntos y sin barra de controles. Con «reducir movimiento» activado no hay animación ni avance automático. «Apertura prevista para verano de 2027» queda fija abajo.
- **Mensajes:** «Recuperación de adicciones en Mallorca», «No es tu culpa», «Pedir ayuda es un primer paso», «No tienes que poder solo» y «Un plan hecho a tu medida».
- **Debajo:** poco texto y bloques visuales que aparecen al hacer scroll: frase de presentación, «Antes de nada» (tres ideas de una línea), banda con la casa, dos bloques grandes (alcohol y otras drogas), cuatro celdas del programa, cuatro pasos para empezar y banda para familias.

## 3. Sistema básico

**Color**
| Uso | Nombre | Valor |
|---|---|---|
| Botones, enlaces, acentos | Azul mar | `#1D4E6E` |
| Bloque del programa, pie | Azul noche | `#112C3B` |
| Bloques de apoyo | Cielo | `#E8EFF3` |
| Fondo | Blanco | `#FFFFFF` |
| Texto | Tinta | `#14212B` |
| Texto secundario | Gris azulado | `#4A5A66` |

Sin degradados. La capa oscura sobre las fotos es un color plano.

**Tipografía**: Figtree en todo. Titulares en peso 700 y minúsculas, con tamaños moderados (h1 de 2,1 a 3,4 rem). Texto a 17 px, interlineado 1,7 y líneas de menos de 40 rem.

**Botones**: principal en azul con texto blanco (48 px de alto, esquinas de 4 px). En la portada y en bloques oscuros se invierte a blanco. La acción secundaria es un enlace subrayado.

**Bloques y tarjetas**: no se usan tarjetas con sombra ni iconos. La estructura la dan columnas separadas por líneas finas y fondos que alternan por sección.

**Espacio**: 3,5 a 6,5 rem entre secciones. Las únicas animaciones son las de la portada (aparición del texto, zoom lento de la foto y fundido entre mensajes).

## 4. Qué se ha tomado de la referencia de Despierta

Adoptado como estilo: mensajes cortos a pantalla completa que avanzan solos y a mano, información que empieza justo debajo de la portada, contacto arriba, bloques de color por sección.

No adoptado: textos, imágenes, WhatsApp, formulario, teléfono, mayúsculas, iconos y frases como «Hay salida». No hay material de terceros en el repositorio.

## 5. Textos y datos a confirmar antes de publicar

No he podido leer suspirosrehab.com: el acceso a ese dominio está bloqueado desde el entorno de trabajo.

**Datos que faltan**
1. [PENDIENTE: logo original en vector]. Hoy se muestra «Suspiros Rehab» en texto y un favicon azul liso provisional.
2. [PENDIENTE: canal de contacto oficial (teléfono o correo con dominio propio)]. El botón «Contacto» lleva a una página que explica la apertura prevista.
3. [PENDIENTE: dominio oficial] y titularidad de Netlify, Search Console y Analytics.
4. [PENDIENTE: datos de la titular para el Aviso legal y la Política de privacidad: nombre o razón social, NIF, domicilio y correo].
5. [PENDIENTE: identificador de Google Analytics 4], si se quiere medir visitas.
6. [PENDIENTE: confirmar la nueva paleta azul y la tipografía, que sustituyen al verde anterior].

**Textos que dependen de decisiones del centro**
7. [PENDIENTE: confirmar si el personal está presente 24 horas]. No se menciona.
8. [PENDIENTE: concretar las colaboraciones clínicas]. La web dice que son una intención.
9. [PENDIENTE: confirmar si se quieren dar plazos para visitas, llamadas y móvil].
10. [PENDIENTE: acreditación o licencia]. No se menciona ninguna.
11. [PENDIENTE: confirmar la rutina diaria (horas), las actividades de fin de semana y la mención de la Oración de la Serenidad].
12. [PENDIENTE: confirmar la frase «una casa sin alcohol»].
13. [PENDIENTE: confirmar los mensajes «No es tu culpa» y «No es una cuestión de voluntad ni de carácter» con el equipo clínico].
14. [PENDIENTE: confirmar que el centro puede publicar las fotos de la casa].
15. [PENDIENTE: guardar enlace de origen y licencia de cada foto de Pexels de la portada (grupo, campo, atardecer, manos, salto); las aportó el cliente con licencia]. «No tienes que poder solo» es un texto nuevo: [PENDIENTE: confirmar con el equipo].

**Fuera de esta fase**: formulario, mapa, dirección, nombres de personal, testimonios y blog.
