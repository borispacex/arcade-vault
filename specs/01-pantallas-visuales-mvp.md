# SPEC 01 — Pantallas visuales del MVP

> **Estado:** Implemented
> **Depende de:** ninguno
> **Fecha:** 2026-12-09
> **Objetivo:** Implementar en Next.js todas las pantallas de `references/templates/` como interfaz navegable con datos de ejemplo y sin ningún juego real.

---

## Alcance

**Dentro:**

- Cinco pantallas con ruta propia: biblioteca (`/`), detalle (`/games/[id]`), reproductor (`/games/[id]/play`), acceso (`/auth`) y salón de la fama (`/hall-of-fame`).
- Barra de navegación, menú móvil y footer comunes a todas las pantallas.
- Página 404 con el estilo arcade y un enlace a la biblioteca.
- Búsqueda y filtros por categoría en la biblioteca.
- Pestañas por juego en el salón de la fama.
- Partida simulada en el reproductor: puntuación que sube sola, pausa, reanudar, fin, modal y reinicio.
- Sesión falsa en memoria.
- Datos de ejemplo en un módulo TypeScript tipado.
- Mismo aspecto, textos y clases CSS que la plantilla, en escritorio y móvil.

**Fuera de alcance (para specs futuros):**

- Cualquier juego jugable.
- Autenticación real, cuentas y login con Google o GitHub (los botones no hacen nada).
- Persistencia de cualquier tipo (`localStorage`, cookies, base de datos).
- Backend, route handlers y API.
- Sistema de créditos (`CRÉDITOS · 03` es texto fijo).
- Rediseño o mejoras visuales sobre la plantilla.
- Test runner y tests automatizados.

---

## Modelo de datos

Todo vive en `lib/data.ts`, portado desde `references/templates/data.jsx`.

```ts
export type Category = "ARCADE" | "PUZZLE" | "SHOOTER" | "VERSUS";

export type Game = {
  id: string; // slug usado en la URL, p. ej. "bloque-buster"
  title: string;
  short: string;
  long: string;
  cat: Category;
  cover: string; // clase CSS, p. ej. "cover-bricks"
  color: "cyan" | "magenta" | "green" | "yellow";
  best: number;
  plays: string; // ya formateado, p. ej. "12.4K"
};

export type ScoreRow = {
  rank: number;
  name: string;
  score: number;
  date: string; // "DD/MM/2026"
};
```

El módulo exporta además:

- `GAMES`: los 8 juegos de la plantilla, sin cambios.
- `CATS`: `TODOS` más las cuatro categorías.
- `getGame(id)`: devuelve el juego o `undefined`.
- `seededScores(seed, count)`: el mismo algoritmo de la plantilla, con `PLAYERS` interno.

La sesión vive en `components/session-provider.tsx`:

```ts
type User = { name: string };
// useSession() => { user: User | null; signIn(user: User): void; signOut(): void }
```

No se guarda nada fuera de la memoria del navegador.

---

## Estructura de archivos

| Archivo | Contenido |
| --- | --- |
| `app/layout.tsx` (modifica) | Añade `SessionProvider`, `Nav`, `<main className="av-main">` y `Footer`. |
| `app/page.tsx` (modifica) | Hero y `Library`. |
| `app/games/[id]/page.tsx` | Detalle, componente de servidor. |
| `app/games/[id]/play/page.tsx` | Carga el juego y monta `GamePlayer`. |
| `app/auth/page.tsx` | Monta `AuthForm`. |
| `app/hall-of-fame/page.tsx` | Monta `HallOfFame`. |
| `app/not-found.tsx` | 404 arcade. |
| `eslint.config.mjs` (modifica) | Ignora `references/**`. |
| `app/globals.css` (si hace falta) | Ajustes para enlaces que en la plantilla eran botones o `div`. |
| `components/session-provider.tsx` | Cliente. |
| `components/nav.tsx` | Cliente. |
| `components/footer.tsx` | Servidor. |
| `components/library.tsx` | Cliente: búsqueda, chips y grilla. |
| `components/game-card.tsx` | Cliente: tarjeta con efecto de inclinación. |
| `components/game-player.tsx` | Cliente. |
| `components/auth-form.tsx` | Cliente. |
| `components/hall-of-fame.tsx` | Cliente. |

---

## Plan de implementación

Antes de escribir código: leer las guías de `node_modules/next/dist/docs/` que indica `AGENTS.md` y usar el skill `frontend-design`, como pide `CLAUDE.md`.

1. Crear `lib/data.ts` con los tipos, los datos y las funciones. Comprobar con el chequeo de tipos.
2. Crear `SessionProvider`, `Nav` (con menú móvil) y `Footer`, y montarlos en `app/layout.tsx`. Ajustar `app/page.tsx` para no duplicar `<main>`. El enlace Biblioteca queda activo en `/` y `/games/*`.
3. Crear `GameCard` y `Library` y usarlos en `/` con búsqueda, chips y el estado `NO HAY RESULTADOS`.
4. Crear `/games/[id]` con `generateStaticParams` para los 8 juegos, `notFound()` para el resto, la tabla de 10 puntuaciones y `app/not-found.tsx`.
5. Crear `GamePlayer` y `/games/[id]/play`, con `generateStaticParams` y `notFound()`.
6. Crear `AuthForm` y `/auth`: pestañas, envío, invitado y botones sociales sin acción. Al entrar, redirige a `/`.
7. Crear `HallOfFame` y `/hall-of-fame`: pestañas, podio, tabla y fila propia cuando hay sesión.

Cada paso deja la aplicación ejecutable. Los enlaces a rutas de pasos posteriores muestran 404 hasta que se crean.

---

## Criterios de aceptación

**Build**

- [ ] `npm run lint` termina sin errores.
- [ ] `npx next typegen && npx tsc --noEmit` termina sin errores.
- [ ] `npm run build` termina sin errores.
- [ ] Ninguna pantalla muestra errores ni avisos de hidratación en la consola.

**Navegación**

- [ ] `/`, `/games/bloque-buster`, `/games/bloque-buster/play`, `/auth` y `/hall-of-fame` cargan escribiendo la URL.
- [ ] `/games/xyz`, `/games/xyz/play` y `/xyz` muestran el 404 arcade.
- [ ] Logo, enlaces de la barra, tarjetas y botones llevan a la misma pantalla que en la plantilla.
- [ ] En móvil, el botón `≡` abre el menú y este se cierra al elegir un enlace o pulsar fuera.
- [ ] Tarjetas y enlaces se pueden activar con el teclado.

**Biblioteca y salón**

- [ ] Se muestran 8 tarjetas sin filtros.
- [ ] Buscar `ca` muestra solo `CAÍDA` y `ROCAS`.
- [ ] El chip `SHOOTER` muestra solo `INVASORES` y `ROCAS`.
- [ ] Una búsqueda sin coincidencias muestra `NO HAY RESULTADOS`.
- [ ] Cambiar de pestaña en el salón cambia el podio y la tabla.

**Reproductor**

- [ ] La puntuación sube sola y `PAUSA` la detiene y muestra `EN PAUSA`.
- [ ] `FIN` abre el modal con la puntuación final.
- [ ] `GUARDAR PUNTUACIÓN` muestra `PUNTUACIÓN GUARDADA` y no escribe nada en `localStorage`.
- [ ] `JUGAR DE NUEVO` vuelve a puntuación 0 y nivel 01.
- [ ] Salir del reproductor y volver a entrar empieza una partida desde 0.

**Sesión**

- [ ] Tras entrar con `px_kai`, la barra muestra `PX_KAI` y el reproductor lo usa como jugador.
- [ ] Con sesión, el salón muestra la fila `TU MEJOR MARCA`.
- [ ] Pulsar el nombre en la barra cierra la sesión.
- [ ] Recargar la página cierra la sesión.

**Fidelidad visual**

- [ ] Cada pantalla coincide con la plantilla en capturas de Playwright a 1280×800 y 390×844.

Para comparar, la plantilla se sirve por HTTP (por ejemplo, `python3 -m http.server` dentro de `references/templates/`). Se admiten diferencias en la puntuación simulada y en el fotograma de las animaciones.

---

## Decisiones

- **Sí:** rutas reales en inglés (`/games/[id]`, `/hall-of-fame`). La interfaz sigue en español.
- **No:** una sola página con estado como la plantilla. Se pierden las URLs y el botón atrás.
- **Sí:** partida simulada. Permite ver todos los estados visuales del reproductor.
- **Sí:** sesión en memoria. **No:** `localStorage`, porque obliga a manejar la hidratación y no aporta a un MVP visual.
- **Sí:** datos en `lib/data.ts`. **No:** JSON ni API interna, que adelantan trabajo del backend.
- **Sí:** `components/` y `lib/` en la raíz. `app/` queda para rutas.
- **Sí:** misma apariencia con `<Link>` y botones reales. **No:** copiar los elementos con `onClick` que no funcionan con teclado.
- **Sí:** 404 con estilo propio. La plantilla deja la pantalla en blanco.
- **Sí:** el nivel sube uno por cada 2500 puntos, empezando en 01. **No:** la regla de la plantilla, que sube a 02 o 03 con los primeros puntos.
- **Sí:** el lint ignora `references/**`. Son maquetas que usan variables globales del navegador y no forman parte de la aplicación.
- **Sí:** el reproductor y el formulario de acceso se reinician al salir de la pantalla, como en la plantilla.
- **Sí:** la biblioteca y el salón conservan búsqueda, filtro y pestaña al volver. Es el comportamiento por defecto de Next con `cacheComponents` y difiere de la plantilla.

---

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| Con `cacheComponents`, Next oculta las páginas en lugar de desmontarlas y el estado sobrevive a la navegación. | Reiniciar el estado en la limpieza de un `useLayoutEffect` en `GamePlayer` y `AuthForm`. Ver `docs/app/guides/preserving-ui-state.md`. |
| Un nombre de jugador copiado a estado al montar queda desactualizado al cambiar de sesión. | Derivarlo de `useSession()` en el render y guardar en estado solo lo que escriba el usuario. |
| `usePathname` en `Nav` puede exigir `<Suspense>` en rutas con parámetros desconocidos. | Envolver la parte que lo usa en `<Suspense>` con la barra sin enlace activo como fallback. |
| El cálculo de nivel de la plantilla usa `setState` dentro de un efecto y el lint puede rechazarlo. | Calcular el nivel a partir de la puntuación, sin estado propio. |
| Un `<Link>` con clases `btn` o `card` puede verse subrayado o con color de enlace. | Corregirlo en `app/globals.css`. |

---

## Qué **no** entra en este spec

- Juegos jugables.
- Autenticación real.
- Persistencia y puntuaciones reales.
- Backend o base de datos.
- Rediseño visual.

Cada uno, si llega, tendrá su propio spec.
