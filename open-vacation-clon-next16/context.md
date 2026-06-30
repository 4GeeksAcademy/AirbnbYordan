# 1. Descripción del Usuario y Objetivo

## Perfil de usuario
La plataforma está dirigida a personas que desean reservar alojamientos temporales para viajes de ocio, trabajo remoto o escapadas cortas. También contempla usuarios que comparan opciones antes de decidir, priorizando precio, ubicación, capacidad y comodidades.

## Objetivo principal del usuario
El usuario busca descubrir propiedades disponibles de forma rápida, filtrar resultados relevantes y llegar a una vista de detalle con información suficiente para tomar una decisión de reserva.

## Objetivo de negocio del producto
Reproducir la experiencia esencial de Airbnb en un entorno de aprendizaje frontend: navegación fluida, descubrimiento de propiedades, filtros claros y detalle de cada alojamiento, con foco en arquitectura escalable y componentes reutilizables.

---

# 2. Arquitectura de Vistas (Navegación SPA con Next.js <Link>)

## Enfoque de navegación
Se implementará navegación tipo SPA utilizando el App Router de Next.js y enlaces con `<Link />` para evitar recargas completas de página, mejorar percepción de rendimiento y conservar estado de interacción entre rutas.

## Rutas principales

### `/` (Home)
Propósito:
- Servir como puerta de entrada del producto.
- Presentar propuesta de valor y acceso rápido al catálogo.

Contenido sugerido:
- `Navbar` con branding y acceso a acciones principales.
- `Hero` con CTA hacia `/catalog`.
- Secciones breves de categorías destacadas o beneficios.

Navegación:
- CTA principal y enlaces de navegación con `<Link href="/catalog">`.

### `/catalog` (Listado de propiedades)
Propósito:
- Permitir exploración, búsqueda, filtrado y ordenación de alojamientos.

Contenido sugerido:
- `Navbar` persistente.
- `SearchBar` para destino o texto libre.
- `FilterBar` para filtros activos (precio, huéspedes, rating, tipo).
- `SortDropdown` para orden por precio o relevancia.
- `PropertyGrid` con múltiples `PropertyCard`.
- Estados de UI: loading, vacío y error controlado.

Navegación:
- Cada `PropertyCard` enlaza a detalle con `<Link href={`/rooms/${id}`}>`.

### `/rooms/[id]` (Detalle de propiedad)
Propósito:
- Mostrar información ampliada de una propiedad concreta.

Contenido sugerido:
- `Navbar`.
- `RoomGallery` (imagen principal + miniaturas).
- `RoomSummary` (título, ubicación, rating, precio por noche).
- `AmenitiesList`.
- `BookingPanel` (huéspedes, fechas simuladas, CTA de reserva).
- Sección de políticas o reseñas simuladas.

Navegación:
- Retorno al listado con `<Link href="/catalog">`.
- Rutas limpias y semánticas orientadas a SEO.

---

# 3. Especificación de Componentes e Interfaces de TypeScript

## Visión a especificación
Proceso recomendado:
1. Definir experiencia por vista (qué necesita ver y hacer el usuario).
2. Dividir la vista en bloques de UI atómicos y reutilizables.
3. Asignar una única responsabilidad por componente.
4. Definir contratos TypeScript por `props` para asegurar consistencia.
5. Componer componentes pequeños en contenedores de página.

## Componentes base de responsabilidad única

### `<Navbar />`
Responsabilidad:
- Navegación global y acciones rápidas.

Props sugeridas:
```ts
interface NavbarProps {
  currentPath: string;
  onOpenGuestPicker?: () => void;
}
```

### `<SearchBar />`
Responsabilidad:
- Capturar término de búsqueda (destino/keyword).

Props sugeridas:
```ts
interface SearchBarProps {
  query: string;
  onChangeQuery: (value: string) => void;
  onSubmit: () => void;
}
```

### `<FilterBar />`
Responsabilidad:
- Mostrar y modificar filtros activos del catálogo.

Props sugeridas:
```ts
interface ActiveFilters {
  minPrice?: number;
  maxPrice?: number;
  guests?: number;
  propertyType?: "apartment" | "house" | "room";
  rating?: number;
}

interface FilterBarProps {
  filters: ActiveFilters;
  onChangeFilters: (next: ActiveFilters) => void;
  onResetFilters: () => void;
}
```

### `<SortDropdown />`
Responsabilidad:
- Definir criterio de orden del listado.

Props sugeridas:
```ts
type SortOption = "relevance" | "price-asc" | "price-desc";

interface SortDropdownProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}
```

### `<PropertyCard />`
Responsabilidad:
- Presentar resumen de una propiedad y permitir navegación a detalle.

Modelo y props sugeridas:
```ts
interface Property {
  id: string;
  title: string;
  location: string;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  maxGuests: number;
  coverImage: string;
  amenities: string[];
}

interface PropertyCardProps {
  property: Property;
}
```

### `<PropertyGrid />`
Responsabilidad:
- Renderizar una grilla de tarjetas y estados de listado.

Props sugeridas:
```ts
interface PropertyGridProps {
  items: Property[];
  isLoading: boolean;
  isEmpty: boolean;
}
```

### `<GuestCounter />`
Responsabilidad:
- Incrementar/decrementar huéspedes con límites.

Props sugeridas:
```ts
interface GuestCounterProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}
```

### `<RoomGallery />`, `<RoomSummary />`, `<BookingPanel />`
Responsabilidad:
- Componer la vista de detalle por secciones independientes y testeables.

Props sugeridas:
```ts
interface RoomGalleryProps {
  images: string[];
}

interface RoomSummaryProps {
  title: string;
  location: string;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
}

interface BookingPanelProps {
  guests: number;
  onGuestsChange: (value: number) => void;
  onReserve: () => void;
}
```

---

# 4. Estrategia de Estado Global/Local simulado

## Principios
- Mantener estado local con `useState` en componentes de página cuando la necesidad sea específica de la vista.
- Extraer lógica compartida a hooks reutilizables cuando dos o más vistas consuman la misma fuente de verdad.
- Simular llamadas remotas con `useEffect` + `setTimeout` para representar cargas asíncronas.

## Estado para `/catalog`
Estados recomendados:
```ts
const [query, setQuery] = useState("");
const [filters, setFilters] = useState<ActiveFilters>({});
const [sortBy, setSortBy] = useState<SortOption>("relevance");
const [guests, setGuests] = useState(1);

const [items, setItems] = useState<Property[]>([]);
const [isLoading, setIsLoading] = useState(true);
const [error, setError] = useState<string | null>(null);
```

Flujo de carga simulada asíncrona:
```ts
useEffect(() => {
  setIsLoading(true);
  setError(null);

  const timer = setTimeout(() => {
    try {
      // Simulación de fetch + transformación
      const data = mockProperties;
      setItems(data);
    } catch {
      setError("No se pudieron cargar las propiedades.");
    } finally {
      setIsLoading(false);
    }
  }, 800);

  return () => clearTimeout(timer);
}, []);
```

Flujo de filtrado y ordenación (síncrono en cliente):
- `query` filtra por `title`/`location`.
- `filters` aplica rangos y reglas acumulativas.
- `guests` descarta propiedades con capacidad insuficiente.
- `sortBy` ordena el resultado final por precio ascendente/descendente o relevancia.

Resultado derivado:
```ts
const visibleProperties = useMemo(() => {
  // 1) Filtrar por query
  // 2) Aplicar filtros activos
  // 3) Aplicar orden
  // 4) Devolver colección final
  return transformProperties(items, { query, filters, guests, sortBy });
}, [items, query, filters, guests, sortBy]);
```

## Estado para `/rooms/[id]`
Estados recomendados:
```ts
const [room, setRoom] = useState<Property | null>(null);
const [isLoading, setIsLoading] = useState(true);
const [guests, setGuests] = useState(1);
```

Carga simulada por id:
```ts
useEffect(() => {
  setIsLoading(true);

  const timer = setTimeout(() => {
    const found = mockProperties.find((p) => p.id === id) ?? null;
    setRoom(found);
    setIsLoading(false);
  }, 600);

  return () => clearTimeout(timer);
}, [id]);
```

## Estado global simulado (sin librerías externas)
Para compartir criterios entre vistas (por ejemplo, `query`, `guests`, filtros persistentes), usar un `React.Context` con proveedor en layout de catálogo:

```ts
interface CatalogUIState {
  query: string;
  guests: number;
  filters: ActiveFilters;
  sortBy: SortOption;
}
```

Uso recomendado:
- Context para estado de interfaz compartido.
- Estado local para comportamientos puntuales de cada componente.
- Mantener funciones puras de transformación para facilitar testing.

## Escenarios de carga simulados
- Síncrono: búsqueda, filtros y ordenación se ejecutan instantáneamente sobre datos ya cargados.
- Asíncrono: carga inicial de catálogo y detalle con `setTimeout` para representar latencia de red.
- UX esperada: skeleton o placeholders durante `isLoading`, estado vacío cuando no hay resultados y mensajes de error recuperables.
