# ADR-003: Identidad Visual y Tratamiento del Logo

* **Estado:** Aceptado
* **Fecha:** 2026-08-31

## Contexto
El activo de marca se recibió como `assets/logo genial smile care.jpeg` (1408×768, fondo crema uniforme). Para usarlo en la web se requiere una versión con fondo transparente y una versión vectorial, sin alterar ni reemplazar el archivo original.

## Decisiones
1. **Activos generados sin reemplazar el original:** `logo-genial-smile-care.png` (transparente, 400×460, escala de grises + alpha) y `logo-genial-smile-care.svg` (vectorial, 153 curvas, `viewBox="0 0 526 606"`), publicados en `public/images/` y con copia en `assets/`.
2. **Procesamiento de imagen:** recorte de márgenes, remoción de fondo por umbral de distancia al color de fondo y limpieza morfológica con Pillow + numpy + scipy. Vectorización con `potracer` (puerto puro de Potrace); se descartó `vtracer` por fallos de ejecución (Access Violation) en el entorno actual.
3. **Uso en la interfaz:** el logo reemplaza al icono genérico en `Navbar` y `Footer`, que son sus únicos puntos de aparición.
4. **Nomenclatura de marca:** se elimina el sufijo `.com` del nombre, quedando «Genial Smile Care» en navbar, footer y pie de copyright.
5. **Color de marca del logo:** el logo se tiñe con el dorado institucional (`#D4AF37`, token `accent`) mediante la utilidad `.logo-accent` definida en `globals.css`: `filter: brightness(0) invert(96%) sepia(87%) saturate(753%) hue-rotate(323deg) brightness(69%) contrast(171%) drop-shadow(0 1px 1px rgba(0,0,0,.25))`. La cadena se calculó por optimización numérica (error RMS 0.0 frente al hex objetivo) y se centraliza en una clase CSS por legibilidad y reutilización. Sobre el fondo oscuro del footer el contraste dorado resultante es de ≈7:1.

## Consecuencias
- La marca se muestra con el activo real, en el dorado institucional y es escalable (PNG para bitmaps, SVG para usos vectoriales).
- El color del logo se controla por CSS, sin necesidad de regenerar activos.
- Los activos derivados son reproducibles a partir del JPEG original, que se conserva intacto en `assets/`.
