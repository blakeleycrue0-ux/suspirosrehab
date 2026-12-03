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

## 2. Diseño (Mediterráneo premium / editorial)

Capturas en `docs/diseno/`.

- **Cabecera:** fondo blanco, logo a la izquierda, navegación centrada con subrayado fino turquesa al pasar el cursor y botón «Contacto» con línea a la derecha. Al bajar se compacta y aparece una línea fina. En móvil: logo y menú hamburguesa; el menú se despliega en marfil con el botón de contacto dentro.
- **Portada, carrusel de imágenes con mensajes:** se conserva tal cual (cinco fotos, cinco mensajes, aparición del texto, avance automático y manual). Solo se ha ajustado su altura porque la cabecera ya no se superpone. Por eso mantiene su tipografía original.
- **Debajo, composiciones distintas:** presentación editorial con etiqueta; «Antes de nada» como lista con titulares en cursiva; la casa con dos fotos superpuestas; sección partida foto/verde profundo para qué tratamos; programa en lista con foto vertical; pasos de inicio como línea de tiempo; familias en sección partida inversa; pie en marfil.
- **Páginas interiores:** mismas estructura y textos, con la nueva tipografía, números en cursiva y líneas finas.

## 3. Sistema básico

| Uso | Nombre | Valor |
|---|---|---|
| Fondo dominante | Blanco | `#FFFFFF` |
| Fondo secundario | Marfil | `#F5F3EC` |
| Detalles, líneas, puntos | Verde turquesa | `#79AAA4` |
| Detalles y números | Verde salvia | `#879477` |
| Texto, botones, secciones oscuras | Verde profundo | `#244642` |
| Gris cálido | Gris cálido | `#777A73` (texto secundario en `#5C6059` para cumplir contraste) |

**Tipografía:** Cormorant Garamond para titulares y DM Sans para texto, navegación y botones (autoalojadas). Botones con esquinas de 2 px, sin sombras ni degradados.

**Movimiento:** transiciones suaves, subrayados en hover y aparición sutil al hacer scroll. Se desactiva con «reducir movimiento».

## 4. Qué se ha tomado de la referencia de Despierta

Adoptado como estilo: mensajes cortos a pantalla completa que avanzan solos y a mano, información que empieza justo debajo de la portada, contacto arriba, bloques de color por sección.

No adoptado: textos, imágenes, WhatsApp, formulario, teléfono, mayúsculas, iconos y frases como «Hay salida». No hay material de terceros en el repositorio.

## 5. Textos y datos a confirmar antes de publicar

No he podido leer suspirosrehab.com: el acceso a ese dominio está bloqueado desde el entorno de trabajo.

**Datos que faltan**
1. [PENDIENTE: logo original en vector]. Hoy se usa el logo en imagen (recortado en círculo) sin texto al lado.
2. [PENDIENTE: canal de contacto oficial (teléfono o correo con dominio propio)]. El botón «Contacto» lleva a una página que explica la apertura prevista.
3. [PENDIENTE: dominio oficial] y titularidad de Netlify, Search Console y Analytics.
4. [PENDIENTE: datos de la titular para el Aviso legal y la Política de privacidad: nombre o razón social, NIF, domicilio y correo].
5. [PENDIENTE: identificador de Google Analytics 4], si se quiere medir visitas.
6. [PENDIENTE: confirmar la paleta (verde turquesa, salvia y profundo con marfil) y la tipografía].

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
