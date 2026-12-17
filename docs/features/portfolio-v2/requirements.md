# Portfolio V2

La V2 integra al sitio original el boceto V11 aprobado. Se publica desde las páginas bilingües de `public/portfolio-v2/`, que usan las imágenes del catálogo original. La V1 sigue en Next.js con sus componentes y fuentes de datos originales.

- La raíz muestra la V2 en inglés. `/es` muestra la versión en español y `/v2` y `/v2/en` identifican la variante inglesa; `/v2/es` identifica la española.
- `/v1` abre el diseño anterior. La etiqueta Git `portfolio-v1` apunta al estado previo al cambio.
- La etiqueta `portfolio-v2` identifica la integración. Para devolver la V1 a la raíz, revertir el commit de esa etiqueta. Para revisar la V1 sin cambiar de rama, abrir `/v1`.

## Aceptación

- El navbar recupera la marca del nombre entre símbolos de código. Mantiene el orden Portfolio, Proyectos destacados, Más proyectos, Workflow y Contacto, con el selector de color y las banderas.
- Proyectos destacados abre en grilla. Los iconos alternan entre grilla y casos completos. Las galerías conservan el orden de las capturas y permiten ampliarlas. El cambio de idioma conserva el recorrido y la vista elegida.
- Workflow, los proyectos adicionales y los enlaces a CV y contacto funcionan en ambas versiones de idioma. Los efectos respetan la preferencia de movimiento reducido.
- La portada y el contacto ofrecen el CV FDE actual en español e inglés con etiquetas que indican el idioma; ambos PDF coinciden con las fuentes de `nico-codex-new/socials/cv/cv-fde/`.
- La V1 y la V2 se pueden abrir por separado y tienen referencias de Git recuperables.
