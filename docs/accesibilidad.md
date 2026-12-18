# Accesibilidad

La accesibilidad engloba muchos criterios, desde el contraste del texto hasta los subtítulos de un video, y Farito DS cubre cuatro: **contraste**, **navegación por teclado**, **nombre accesible** y **lectura con lector de pantalla**.

Son las cuatro que dependen de cómo está hecho cada componente. Un componente no se considera terminado hasta que cumple las cuatro ([ADR-001](./adr/001-alcance.md), principio 3). Lo que queda fuera está en la tabla del final.

---

## 1. Contraste

**Qué pide.** Todo lo que hay que ver tiene que distinguirse bien de lo que tiene detrás.

| Qué | Contraste mínimo con su fondo |
|---|---|
| Texto, de cualquier tamaño | **4,5 : 1** |
| Iconos que comunican algo | **3 : 1** |
| Bordes de los campos y de los botones que se reconocen por su contorno | **3 : 1** |
| Anillo de foco | **3 : 1** |

**Por qué importa.** Con poca luz, con la pantalla al sol, con la vista cansada o con baja visión, un gris claro desaparece. En Farito ese gris puede ser la dosis de un medicamento.

El contraste se mide, no se mira a ojo: el verde del botón principal se veía bien y daba 3,67. Se mide en **modo claro y en modo oscuro**, porque un par que pasa en uno puede no pasar en el otro.

**✅ Bien**

El borde de un campo de texto usa `color.border.neutral.strong` (`neutral.500`): **4,73 : 1** sobre blanco. Se ve dónde está el campo sin tener que adivinar.

**❌ Mal**

El borde que tenían antes los campos, `neutral-300`: **1,48 : 1** sobre blanco. El campo se perdía en el fondo, y en oscuro pasaba lo mismo (1,91).

Lo mismo con un texto secundario en `neutral.400`: **2,59 : 1** sobre blanco. Elegante, pero muchas personas no pueden leerlo.

**Checklist**

- [ ] Cada texto da 4,5 o más sobre su fondo, también el texto de ejemplo de un campo y el de un botón.
- [ ] Cada icono que dice algo por sí mismo da 3 o más.
- [ ] El borde de cada campo y de cada botón con contorno da 3 o más contra el fondo de la página.
- [ ] El anillo de foco da 3 o más.
- [ ] Medido en modo claro **y** en modo oscuro.
- [ ] Si es un color nuevo de los tokens, `npm run contrast` lo mide solo contra sus fondos (resultado en [contraste.md](./contraste.md)).
- [ ] En todos los estados: normal, al pasar el ratón, pulsado y con error. Lo deshabilitado no cuenta, porque no se puede usar.

---

## 2. Navegación por teclado

**Qué pide.** Todo lo que se hace con el ratón se puede hacer con el teclado:

| Tecla | Qué hace |
|---|---|
| **Tab** / **Mayús + Tab** | Pasa al siguiente elemento interactivo, o vuelve al anterior |
| **Enter** | Activa un botón o un enlace |
| **Espacio** | Activa un botón, marca una casilla |
| **Esc** | Cierra lo que se abrió encima: un menú, un diálogo |

Además:

- **El orden tiene sentido.** El foco avanza como se lee la pantalla: de arriba abajo y de izquierda a derecha. No salta de la cabecera al pie y vuelve al medio.
- **Siempre se ve dónde está el foco.** Con un **anillo doble**: uno de color por dentro y uno blanco por fuera. Sobre un fondo claro se ve el de color; sobre uno oscuro o de color, el blanco. Así pasa 3 : 1 sobre cualquier fondo. Entre el componente y el anillo queda una separación del color del fondo de la página, para que el anillo de color no se pegue a un botón del mismo color. Los tokens: `color.border.focus` (el de color) y `color.border.focus.inverted` (el blanco).

**Por qué importa.** Hay personas que no pueden usar un ratón: por movilidad, por temblor, porque usan un lector de pantalla o un dispositivo de botones. Si un control no llega con el teclado, para ellas no existe.

**✅ Bien**

```tsx
<Button onClick={confirmAppointment}>Confirmar cita</Button>
```

`Button` es un `<button>` de verdad: recibe el foco con Tab y se activa con Enter y con Espacio sin escribir nada más.

El anillo doble sobre una cabecera de color de marca: el anillo azul apenas se distingue del fondo, pero el blanco de fuera da más de 5 : 1.

**❌ Mal**

```tsx
<div className="..." onClick={confirmAppointment}>Confirmar cita</div>
```

Se ve igual que un botón, pero no recibe el foco y el teclado no puede activarlo.

Un anillo de un solo color, azul de marca (`brand.600`), sobre esa misma cabecera de color de marca: **1 : 1**. No se ve. Y con `outline: none` y nada a cambio, no se ve nunca.

**Checklist**

- [ ] Con Tab se llega a todo lo interactivo, y a nada que no lo sea.
- [ ] Enter y Espacio activan los botones; Esc cierra lo que se abrió.
- [ ] El orden del foco sigue el orden de lectura. Sin `tabIndex` positivos.
- [ ] Al tabular, el anillo doble se ve en cada elemento, en los dos modos.
- [ ] El foco nunca queda atrapado: se puede salir de cualquier parte con el teclado.
- [ ] Al cerrar algo con Esc, el foco vuelve al elemento que lo abrió.
- [ ] Si un botón pasa a "cargando" después de pulsarlo, conserva el foco: no se deshabilita, se bloquea.
- [ ] Su historia `Keyboard` en Storybook pasa (pestaña Interactions).

---

## 3. Nombre accesible

**Qué pide.** Cada componente interactivo tiene un nombre que el lector de pantalla puede leer. Sale de una de tres fuentes:

| Fuente | Cuándo se usa | Ejemplo |
|---|---|---|
| **Su texto** | Siempre que tenga texto visible | `<Button>Guardar</Button>` → "Guardar, botón" |
| **Su `label`** | En los campos de un formulario | `<Input label="Nombre" />` → "Nombre, campo de texto" |
| **Un `aria-label`** | Solo cuando no hay texto visible, como un botón que es solo un icono | `<Button iconStart={IconSearch} aria-label="Buscar" />` → "Buscar, botón" |

El nombre dice **qué hace**, no cómo se ve: "Buscar", no "Lupa".

**Por qué importa.** Un lector de pantalla no ve el icono de la lupa ni el campo al lado de la palabra "Nombre". Si el control no tiene nombre, solo anuncia "botón" o "campo de texto", y la persona tiene que adivinar.

**✅ Bien**

```tsx
<Input label="Medicamento" placeholder="Por ejemplo, ibuprofeno" />
<Button iconStart={IconTrash} variant="error" aria-label="Borrar recordatorio" />
```

**❌ Mal**

```tsx
<Input placeholder="Medicamento" />
<Button iconStart={IconTrash} variant="error" />
```

El texto de ejemplo desaparece en cuanto se empieza a escribir y muchos lectores no lo leen como nombre. El botón de la papelera se anuncia como "botón", sin más: ¿borra el recordatorio, la cita o la receta?

**Checklist**

- [ ] Cada botón tiene texto visible o, si es solo un icono, un `aria-label`.
- [ ] Cada campo tiene su `label`. El texto de ejemplo no sustituye al `label`.
- [ ] El nombre dice qué hace el control, no cómo se ve.
- [ ] Si hay dos controles con el mismo texto en la pantalla, el nombre los distingue ("Borrar cita del dentista", "Borrar cita del clínico").
- [ ] Revisado con un lector de pantalla, o con el árbol de accesibilidad del navegador: ningún control se anuncia sin nombre.
- [ ] El panel **Accessibility** de su historia en Storybook no marca ningún fallo.

`Button` e `Input` no dejan escribirse sin nombre: TypeScript rechaza un botón sin texto, `aria-label` ni `aria-labelledby`, y un campo sin `label`, `aria-label` ni `aria-labelledby`.

---

## 4. Lectura con lector de pantalla

**Qué pide.** Dos cosas.

**Los encabezados van en orden.** Un `h1` por pantalla, después `h2` para las secciones, después `h3` dentro de ellas. No se salta de `h1` a `h4`, y un texto en negrita no reemplaza un encabezado. `Card` elige su nivel con `headingLevel`.

**Cada icono o imagen con significado tiene texto alternativo; los decorativos se ocultan.**

| Tipo | Qué hacer |
|---|---|
| Con significado, sin texto al lado que lo diga | Texto alternativo: `alt` en una imagen, `aria-label` en un icono |
| Decorativo, o repite lo que ya dice el texto de al lado | Se oculta: `aria-hidden="true"` en un icono, `alt=""` en una imagen |

**Por qué importa.** Quien usa un lector de pantalla no recorre la página de arriba abajo: salta de encabezado en encabezado para encontrar lo que busca, como quien hojea los títulos de un libro. Si los niveles están desordenados, se pierde. Y si cada icono decorativo se anuncia, la lectura se llena de ruido; si un icono importante no se anuncia, se pierde el dato.

**✅ Bien**

```tsx
<h1>Mi salud</h1>
<h2>Próximas citas</h2>
<Card title="Dentista" headingLevel={3} iconStart={IconCalendar}>…</Card>

<Badge variant="warning" iconStart={IconAlertTriangle}>Vence pronto</Badge>
```

Los encabezados bajan de uno en uno. El icono del calendario y el del triángulo son decorativos, porque el texto de al lado ya dice lo mismo: los componentes los ocultan solos con `aria-hidden`.

**❌ Mal**

```tsx
<h1>Mi salud</h1>
<h4>Próximas citas</h4>
<p className="font-bold">Dentista</p>

<IconAlertTriangle />
<span>140 mg/dL</span>
```

De `h1` se salta a `h4`, y "Dentista" parece un título pero el lector no lo encuentra como tal. El triángulo es lo único que avisa de que el valor está fuera de rango, y no tiene texto: quien no lo ve, no se entera.

**Checklist**

- [ ] Hay un solo `h1` por pantalla.
- [ ] Los niveles bajan de uno en uno, sin saltos.
- [ ] Lo que parece un título es un encabezado de verdad, no un texto en negrita.
- [ ] Cada icono o imagen que comunica algo tiene texto alternativo.
- [ ] Cada icono o imagen decorativa está oculta (`aria-hidden="true"` o `alt=""`).
- [ ] El texto alternativo dice qué significa, no qué dibuja: "Fuera de rango", no "Triángulo amarillo".

`Badge` no deja escribirse sin texto: su icono y su punto están ocultos, así que un badge sin texto no diría nada. `Button`, mientras carga, oculta el círculo que gira pero anuncia "cargando" junto a su nombre ("Guardar (cargando)").

---

## Lo que no se cubre

Estos criterios también son de accesibilidad, pero este design system no los cubre por ahora. Cuando alguno se incorpore, pasa a ser una regla más de este archivo.

| Criterio | Qué es |
|---|---|
| **Zona táctil mínima** | Lo que se toca con el dedo tiene un tamaño mínimo (24 × 24 px como mínimo, 44 × 44 px lo recomendable) para no pulsar el vecino por error |
| **No depender solo del color** | Un estado nunca se comunica solo con color: lo acompaña un texto, un icono o una forma, para quien no distingue colores |
| **Texto ampliable al 200 %** | Si la persona agranda el texto al doble, todo se sigue leyendo y nada se corta ni se superpone |
| **Pantallas estrechas sin scroll horizontal** | En una pantalla de 320 px de ancho, o con mucho zoom, el contenido se reacomoda en una columna y solo hace falta desplazarse hacia abajo |
| **Movimiento reducido** | Si la persona pidió en su sistema menos movimiento, las animaciones se quitan o se reducen. A algunas personas el movimiento les provoca mareo |
| **Tiempo suficiente** | Si algo tiene un límite de tiempo, como una sesión que caduca, se avisa y se puede ampliar |
| **Subtítulos y transcripciones** | Lo que se escucha también se puede leer: subtítulos en los videos y transcripción en los audios, como las consultas grabadas |
| **Idioma de la página** | La página declara en qué idioma está, para que el lector de pantalla pronuncie bien |
| **Lenguaje sencillo** | Los textos se entienden sin formación médica ni técnica: frases cortas, palabras de uso común, términos explicados |
| **Sin destellos** | Nada parpadea más de tres veces por segundo. Los destellos pueden provocar crisis en personas con epilepsia fotosensible |
| **Ayuda con los errores** | Cuando algo falla, se dice qué falló y cómo arreglarlo, no solo que hubo un error |

Dos de estos puntos ya están en marcha por otro lado, aunque no sean reglas de este archivo:

- **No depender solo del color** ya lo exige el principio 2 del [ADR-001](./adr/001-alcance.md) ("el color nunca viaja solo").
- **Idioma de la página**: `index.html` ya declara `lang="es"`.
