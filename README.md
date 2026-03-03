# 🗂️ Angular Bootstrap App v2.0

Proyecto académico full-stack que integra **Angular 17**, **Bootstrap 5**, **NgRx**, **Dexie** y una **API Express**, cubriendo los módulos de navegación, modularidad e integración con backend sin persistencia.

---

## 🚀 Cómo ejecutar

### Requisitos previos
- Node.js >= 18
- Angular CLI (`npm install -g @angular/cli`)

### 1. Instalar dependencias del frontend
```bash
cd angular-bootstrap-app-v3
npm install
```

### 2. Levantar la API Express (backend)
```bash
cd backend
npm install
node server.js
# ✅ API corriendo en http://localhost:3000
```

### 3. Levantar Angular (en otra terminal)
```bash
cd angular-bootstrap-app-v3
npm start
# ✅ App en http://localhost:4200
```

### 4. Credenciales de acceso
| Campo    | Valor   |
|----------|---------|
| Usuario  | `admin` |
| Contraseña | `1234` |

---

## 📁 Estructura del proyecto

```
angular-bootstrap-app-v3/
│
├── backend/                              ← API Express (sin base de datos)
│   ├── server.js                         ← GET /api/tasks + POST /api/tasks
│   └── package.json
│
├── package.json                          ← Bootstrap, NgRx, Dexie, Angular
├── angular.json
├── tsconfig.json
├── tsconfig.app.json
│
└── src/
    ├── index.html
    ├── main.ts
    ├── styles.scss                       ← @import Bootstrap (estilos globales)
    │
    └── app/
        ├── app.module.ts                 ← DI: useValue, useClass, useExisting
        ├── app-routing.module.ts         ← Rutas con redirect + canActivate
        ├── app.component.ts / .html      ← <router-outlet> raíz
        │
        ├── auth/
        │   ├── auth.service.ts           ← estaLogueado(), login(), logout()
        │   └── auth.guard.ts             ← canActivate() protege rutas
        │
        ├── core/
        │   ├── tokens.ts                 ← InjectionToken APP_CONFIG
        │   └── logger.ts                 ← BaseLoggerService, ConsoleLoggerService, FileLoggerService
        │
        ├── db/
        │   └── app-database.ts           ← Dexie — tabla tasks (IndexedDB)
        │
        ├── services/
        │   └── task-api.service.ts       ← HttpClient + NgRx dispatch + Dexie
        │
        ├── validators/
        │   └── custom.validators.ts      ← minPalabras(n), noCaracteresEspeciales
        │
        ├── models/
        │   └── item.model.ts             ← interfaces Item, VoteItem
        │
        ├── store/
        │   ├── actions/task.actions.ts   ← agregarTarea, eliminarTarea, votarPositivo, votarNegativo…
        │   ├── reducers/
        │   │   ├── task.reducer.ts       ← reducer de tareas
        │   │   └── vote.reducer.ts       ← reducer de votaciones
        │   └── selectors/
        │       └── app.selectors.ts
        │
        ├── components/
        │   ├── header/                   ← @HostBinding, logout
        │   └── task-form/                ← @Output EventEmitter, FormBuilder, validaciones
        │
        └── pages/
            ├── login-page/               ← Página pública (sin guard)
            ├── home-page/                ← Protegida por AuthGuard
            └── votes-page/               ← Protegida por AuthGuard
```

---

## ✅ Cumplimiento de requisitos

### Módulo 1 — Componentes, formularios y directivas

| # | Requisito | Archivo |
|---|-----------|---------|
| 1 | `bootstrap` instalado como paquete npm | `package.json` |
| 2 | Importación CSS de Bootstrap en estilos globales | `src/styles.scss` |
| 3 | Componente con estilos Bootstrap | `header.component.html`, `task-form.component.html` |
| 4 | Sintaxis `{{ }}` con variables TypeScript | Todos los componentes |
| 5 | Componente contenedor con array de objetos | `home-page.component.ts` — `items: Item[]` |
| 6 | `<ul>` + `<li>` + `*ngFor` | `home-page.component.html` |
| 7 | `@HostBinding` | `header.component.ts` |
| 8 | Formulario HTML con variables de plantilla `#` | `item-list.component.html` |
| 9 | Click en submit invoca función con variables `#` | `item-list.component.html` |
| 10 | Función agrega al array y actualiza UI reactivamente | `item-list.component.ts` — `agregarItem()` |

### Módulo 2 — Reactive Forms, NgRx y EventEmitter

| # | Requisito | Archivo |
|---|-----------|---------|
| 1 | `@Output` con `EventEmitter` | `task-form.component.ts` — `@Output() tareaNueva` |
| 2 | Rutas con `redirect` y `component` en módulo | `app-routing.module.ts` |
| 3 | `<router-outlet>` como enrutador raíz | `app.component.html` |
| 4 | `FormBuilder` + `FormGroup` en constructor | `task-form.component.ts` |
| 5 | Controles `formGroup` vinculados a `input type="text"` | `task-form.component.html` — `formControlName` |
| 6 | Padre escucha `@Output` del hijo | `home-page.component.html` — `(tareaNueva)="onTareaNueva($event)"` |
| 7 | Validación `required` + personalizada parametrizable | `validators/custom.validators.ts` — `minPalabras(n)` |
| 8 | `*ngIf` + `hasError` para mensajes de error | `task-form.component.html` |
| 9 | Reducer con 2 actions: agregar y borrar | `store/reducers/task.reducer.ts` |
| 10 | Votos positivo/negativo con Redux por elemento | `store/reducers/vote.reducer.ts`, `votes-page` |

### Módulo 3 — Guards, DI avanzada, HTTP, Dexie

| # | Requisito | Archivo |
|---|-----------|---------|
| 1 | Guard que usa servicio para verificar si el usuario está logueado | `auth/auth.guard.ts` + `auth/auth.service.ts` |
| 2 | Componente protegido por Guard en su ruta | `app-routing.module.ts` — `canActivate: [AuthGuard]` |
| 3 | `InjectionToken` propio inyectado como dependencia | `core/tokens.ts` — `APP_CONFIG` |
| 4 | DI con `useClass` | `app.module.ts` — `LoggerService → ConsoleLoggerService` |
| 5 | DI con `useExisting` (clases compatibles por herencia) | `app.module.ts` — `FileLoggerService → ConsoleLoggerService` |
| 6 | API Express con array en memoria, GET y POST | `backend/server.js` |
| 7 | Servicio Angular con `HttpClient` asíncrono | `services/task-api.service.ts` |
| 8 | Servicio despacha action a NgRx al recibir respuesta exitosa del POST | `task-api.service.ts` — `store.dispatch(agregarTarea(...))` |
| 9 | Base de datos Dexie con entidad inyectada | `db/app-database.ts` — tabla `tasks` |
| 10 | Al éxito en la API, se guarda también en Dexie | `task-api.service.ts` — `db.guardarTarea(...)` |

---

## 🔌 Endpoints de la API Express

| Método | URL | Descripción |
|--------|-----|-------------|
| `GET`  | `/api/tasks` | Retorna el array de tareas en memoria |
| `POST` | `/api/tasks` | Agrega una tarea (recibe JSON: `nombre`, `descripcion`, `categoria`) |
| `DELETE` | `/api/tasks/:id` | Elimina una tarea por id |

**Ejemplo de POST:**
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Nueva tarea","descripcion":"Descripción de prueba","categoria":"Estudio"}'
```

---

## 🧱 Tecnologías utilizadas

| Tecnología | Versión | Uso |
|------------|---------|-----|
| Angular | 17 | Framework frontend principal |
| Bootstrap | 5.3 | Estilos y componentes UI |
| NgRx Store | 17 | Manejo de estado con Redux |
| Dexie.js | 3.2 | Base de datos IndexedDB en el navegador |
| Express | 4.18 | API REST sin persistencia (backend) |
| RxJS | 7.8 | Programación reactiva y observables |
| TypeScript | 5.2 | Tipado estático |

---

## 🔑 Conceptos Angular aplicados

| Concepto | Descripción |
|----------|-------------|
| `{{ }}` | Interpolación de datos de TypeScript al template |
| `*ngFor` | Directiva estructural para iterar listas |
| `*ngIf` | Directiva estructural condicional |
| `(event)` | Event binding |
| `[property]` | Property binding |
| `formControlName` | Vinculación de controles reactivos |
| `[formGroup]` | Vinculación del FormGroup al formulario HTML |
| `#variable` | Variables de plantilla local |
| `@HostBinding` | Binding de propiedades al elemento host |
| `@Output` + `EventEmitter` | Comunicación hijo → padre |
| `@Inject(TOKEN)` | Inyección de dependencias con token |
| `canActivate` | Guard de rutas |
| `routerLink` | Navegación declarativa |
| `router-outlet` | Punto de renderizado del router |
| `async` pipe | Suscripción a Observables en el template |
| `date` pipe | Formateo de fechas |

---

## 🗃️ Flujo completo al crear una tarea

```
Usuario llena el formulario (task-form)
    ↓
@Output "tareaNueva" emite el evento al componente padre (home-page)
    ↓
home-page llama a TaskApiService.crearTarea()
    ↓
TaskApiService hace POST HTTP a la API Express (localhost:3000)
    ↓
API Express agrega la tarea al array en memoria y responde 201
    ↓
tap() despacha agregarTarea action al store NgRx
    ↓  
Reducer actualiza el estado → *ngFor re-renderiza la lista (reactividad)
    ↓
switchMap() guarda la tarea en Dexie (IndexedDB del navegador)
    ↓
home-page recarga el historial de Dexie para mostrarlo en pantalla
```

---

## 🏗️ Inyección de dependencias configurada

```typescript
providers: [
  // Req #3 — InjectionToken con useValue
  { provide: APP_CONFIG,       useValue:    APP_CONFIG_VALUE     },

  // Req #4 — useClass: LoggerService → ConsoleLoggerService
  { provide: LoggerService,    useClass:    ConsoleLoggerService  },

  // Req #5 — useExisting: FileLoggerService reutiliza instancia de ConsoleLoggerService
  //          Son compatibles porque ambas heredan de BaseLoggerService
  ConsoleLoggerService,
  { provide: FileLoggerService, useExisting: ConsoleLoggerService },
]
```

---

## 📝 Notas

- La API Express no usa base de datos: los datos se pierden al reiniciar el servidor.
- Dexie persiste los datos en el navegador (IndexedDB), sobrevive recargas de página.
- La autenticación es simulada (sin backend real): usuario `admin` / contraseña `1234`.
- Para inspeccionar el store NgRx instala la extensión [Redux DevTools](https://chromewebstore.google.com/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd) en Chrome.
