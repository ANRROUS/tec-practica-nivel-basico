# 📚 Prueba Técnica TEC - Parte 01 (Nivel Básico)

Aplicación web desarrollada con **Next.js 14**, **TypeScript** y **React** que consume la API pública de [Gutendex](https://gutendex.com/) para mostrar una lista de los 10 primeros libros de dominio público.

---

## 🎯 Objetivo

Demostrar conocimientos básicos en:
- Configuración de proyecto Next.js con TypeScript
- Consumo de APIs REST con `fetch`
- Manejo de estados asíncronos (loading, error, success)
- Tipado estricto con TypeScript

---

## 🚀 Tecnologías Utilizadas

- **Next.js 16.0.1** - Framework de React con App Router
- **React 19.2.0** - Biblioteca de componentes
- **TypeScript 5** - Tipado estático
- **CSS Modules** - Estilos aislados por componente
- **Gutendex API** - Catálogo de libros de dominio público

---

## 📁 Estructura del Proyecto

```
parte-01/
├── app/
│   ├── layout.tsx          # Layout principal
│   ├── page.tsx            # Página de inicio
├── components/
│   ├── BookList.tsx        # Componente principal de libros
│   └── BookList.module.css # Estilos del componente
├── styles/
│   └── globals.css         # Estilos globales
│   └── page.module.css     # Estilos de la página
├── public/                 # Archivos estáticos
├── package.json            # Dependencias del proyecto
├── tsconfig.json           # Configuración de TypeScript
└── next.config.ts          # Configuración de Next.js
```

---

## 🛠️ Instalación y Ejecución

### Requisitos Previos

- **Node.js** 18.x o superior
- **npm** o **yarn**

### Pasos de Instalación

1. **Clonar el repositorio** (o descomprimir el archivo)

```bash
cd "./tec-practica-nivel-basico/"
```

2. **Instalar dependencias**

```bash
npm install
```

3. **Ejecutar en modo desarrollo**

```bash
npm run dev
```

4. **Abrir en el navegador**

```
http://localhost:3000
```

### Scripts Disponibles

```bash
npm run dev    # Inicia servidor de desarrollo
npm run build  # Construye para producción
npm run start  # Inicia servidor de producción
npm run lint   # Ejecuta ESLint
```

---

## 🎨 Características de Diseño

- **Paleta de colores**: Morado corporativo `#802B6B`
- **Layout responsive**: Grid adaptable para móviles, tablets y desktop
- **Efectos hover**: Animaciones suaves en las tarjetas
- **Estados visuales**: Feedback claro para loading y errores

---

## 🔧 Implementación Técnica

### Interfaces TypeScript

```typescript
interface Author {
  name: string;
  birth_year?: number | null;
  death_year?: number | null;
}

interface Book {
  id: number;
  title: string;
  authors: Author[];
}

interface GutendexResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Book[];
}
```

### Hooks y Manejo de Estados

El componente utiliza React Hooks para gestionar el ciclo de vida y los estados:

```typescript
const [books, setBooks] = useState<Book[]>([]);
const [loading, setLoading] = useState<boolean>(true);
const [error, setError] = useState<string | null>(null);

useEffect(() => {
  async function fetchBooks() {
    try {
      const response = await fetch("https://gutendex.com/books/?page=1");
      // ... lógica de fetch
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  fetchBooks();
}, []);
```

### Manejo de Estados

- **Loading**: Muestra un contenedor animado con mensaje de carga mientras se obtienen los datos
- **Error**: Presenta un mensaje descriptivo con el código HTTP o error específico
- **Success**: Renderiza el grid de tarjetas con los libros
- **Empty**: Mensaje informativo cuando no hay resultados

### Consumo de API

```typescript
const response = await fetch("https://gutendex.com/books/?page=1");
if (!response.ok) {
  throw new Error(`Error HTTP: ${response.status}`);
}
const data: GutendexResponse = await response.json();
const firstTen = data.results.slice(0, 10);
```

---

## ✅ Criterios de Evaluación Cumplidos

- ✅ **Estructuración del proyecto**: App Router de Next.js con separación clara
- ✅ **Componentes y hooks**: `useState` y `useEffect` correctamente implementados
- ✅ **Tipado TypeScript**: Interfaces completas y tipado estricto
- ✅ **Manejo de estados**: Loading, error y success con feedback visual
- ✅ **Diseño UI/UX**: Interfaz profesional y responsive


## 👨‍💻 Autor

Prueba Técnica para **NXT Abogados**  
Autor: Andrés Arthuro Pineda Paredes
Fecha: Noviembre 2025

---
