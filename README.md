# PoweredAI Frontend

Una aplicación frontend moderna construida con React + TypeScript para la creación de contenido con inteligencia artificial y gestión de redes sociales.

## Tabla de Contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Desarrollo](#desarrollo)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Arquitectura](#arquitectura)
- [Funcionalidades Principales](#funcionalidades-principales)
- [Despliegue](#despliegue)
- [Guía para Desarrolladores](#guía-para-desarrolladores)
- [Resolución de Problemas](#resolución-de-problemas)
- [Contribución](#contribución)

## Características

- **Autenticación** - Sistema de autenticación basado en Firebase
- **Agentes de IA** - Asistentes inteligentes para creación de contenido
- **Integración de Redes Sociales** - Conecta y gestiona cuentas sociales
- **Procesamiento de Pagos** - Integración con Mercado Pago
- **Panel de Cliente** - Gestión integral de usuarios
- **Generación de Imágenes** - Creación de imágenes con IA
- **Gestión de Contenido** - Crea, programa y gestiona publicaciones
- **Herramientas de Storytelling** - Creación de narrativas asistida por IA

## Tecnologías

- **Framework**: React 18 + TypeScript
- **Herramienta de Construcción**: Vite
- **Estilos**: Tailwind CSS
- **Gestión de Estado**: Zustand
- **Formularios**: React Hook Form + validación Yup/Zod
- **Autenticación**: Firebase
- **Cliente HTTP**: Axios
- **Componentes UI**: Radix UI
- **Iconos**: Heroicons, Lucide React
- **Animaciones**: Framer Motion

## Requisitos Previos

- Node.js (versión 18 o superior)
- npm o yarn
- Proyecto de Firebase configurado
- Cuenta de Mercado Pago (para pagos)

## Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd copya-front
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configuración del entorno**
   ```bash
   cp .env.example .env
   ```

## Configuración

### Variables de Entorno

Actualiza el archivo `.env` con tu configuración:

```env
# Configuración de API
VITE_API_BASE_URL=http://localhost:3000/api

# Configuración de Firebase
VITE_FIREBASE_API_KEY=tu-firebase-api-key
VITE_FIREBASE_AUTH_DOMAIN=tu-proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu-proyecto-id
VITE_FIREBASE_STORAGE_BUCKET=tu-proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=tu-sender-id
VITE_FIREBASE_APP_ID=tu-app-id

# Configuración de Pagos
VITE_MERCADOPAGO_PUBLIC_KEY=tu-mercadopago-public-key

# Entorno
VITE_ENVIRONMENT=development
```

### Configuración por Entorno

**Desarrollo (.env.development)**
```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_ENVIRONMENT=development
```

**Producción (.env.production)**
```env
VITE_API_BASE_URL=https://tu-dominio-api.com/api
VITE_ENVIRONMENT=production
```

### Configuración de Firebase

1. **Crear Proyecto Firebase**
   - Ve a [Firebase Console](https://console.firebase.google.com/)
   - Haz clic en "Crear un proyecto"
   - Sigue el asistente de configuración

2. **Habilitar Autenticación**
   - En Firebase Console, ve a **Autenticación**
   - Haz clic en **Comenzar**
   - Ve a la pestaña **Método de acceso**
   - Habilita los proveedores deseados:
     - **Correo/Contraseña** - Habilitar
     - **Google** - Habilitar y configurar consentimiento OAuth

3. **Configurar Aplicación Web**
   - Ve a **Configuración del proyecto** (icono de engranaje)
   - Desplázate a la sección **Tus aplicaciones**
   - Haz clic en el icono de **Aplicación web** (`</>`)
   - Registra tu aplicación con un apodo
   - Copia el objeto de configuración

4. **Configurar Dominios Autorizados**
   - Ve a **Autenticación** > **Configuración** > **Dominios autorizados**
   - Agrega tus dominios:
     - `localhost` (para desarrollo)
     - `tu-dominio.com` (para producción)

### Configuración de Mercado Pago

1. **Crear Cuenta de Desarrollador**
   - Ve a [Mercado Pago Developers](https://www.mercadopago.com/developers)
   - Crea una cuenta o inicia sesión
   - Crea una nueva aplicación

2. **Obtener Claves API**
   - Ve a **Tus integraciones**
   - Selecciona tu aplicación
   - Copia la **Clave Pública**

3. **Configurar Entorno**
   ```env
   # Sandbox (Desarrollo)
   VITE_MERCADOPAGO_PUBLIC_KEY=TEST-tu-clave-publica

   # Producción
   VITE_MERCADOPAGO_PUBLIC_KEY=APP_USR-tu-clave-produccion
   ```

## Desarrollo

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Comandos Disponibles

- `npm run dev` - Iniciar servidor de desarrollo
- `npm run build` - Construir para producción
- `npm run preview` - Vista previa de construcción de producción
- `npm run lint` - Ejecutar ESLint

## Estructura del Proyecto

```
src/
├── components/          # Componentes UI reutilizables
│   ├── Auth/           # Componentes de autenticación
│   ├── ClientDashboard/# Componentes específicos del panel
│   ├── Content/        # Componentes de gestión de contenido
│   ├── Landing/        # Componentes de página de inicio
│   ├── Layout/         # Componentes de diseño
│   ├── Onboarding/     # Flujo de incorporación de usuarios
│   ├── SocialAccounts/ # Integración de redes sociales
│   └── ui/             # Componentes UI base
├── pages/              # Componentes de rutas
│   ├── Admin/          # Páginas del panel de administración
│   └── ClientDashboard/# Páginas del panel de cliente
├── services/           # Capa de servicios API
├── stores/             # Stores de estado Zustand
├── types/              # Definiciones de tipos TypeScript
└── utils/              # Funciones y helpers utilitarios
```

## Arquitectura

### Gestión de Estado

La aplicación utiliza Zustand para la gestión de estado con los siguientes stores:

- **authStore** - Estado y métodos de autenticación
- **userStore** - Perfil de usuario y preferencias
- **contentStore** - Creación y gestión de contenido
- **agentStore** - Configuraciones de agentes IA
- **socialStore** - Conexiones de cuentas de redes sociales
- **storytellingStore** - Gestión de contenido de storytelling
- **scheduledPostStore** - Funcionalidad de programación de posts

### Patrón de Store

```typescript
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      isAuthenticated: false,
      loading: false,
      
      login: async (credentials) => {
        set({ loading: true, error: null });
        // Lógica de autenticación Firebase
        // Llamada API al backend
        // Actualizar estado
      },
      
      logout: () => {
        // Limpiar sesión Firebase
        // Limpiar localStorage
        // Reiniciar estado
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        token: state.token, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);
```

### Sistema de Autenticación

La aplicación usa Firebase para autenticación con integración de backend personalizado:

1. **Firebase Auth** - Maneja autenticación de usuarios (email/contraseña, Google OAuth)
2. **Backend Personalizado** - Valida tokens de Firebase y gestiona datos de usuario
3. **Gestión de Tokens** - Tokens JWT almacenados en localStorage con renovación automática

### Flujo de Autenticación

```typescript
// 1. Usuario se autentica con Firebase
const userCredential = await signInWithEmailAndPassword(auth, email, password);
const idToken = await userCredential.user.getIdToken();

// 2. Enviar token Firebase al backend para validación
const response = await authAPI.firebaseLogin(idToken, userData);

// 3. Almacenar token JWT y actualizar estado
localStorage.setItem('token', response.data.token);
set({ token, isAuthenticated: true });
```

### Capa de Servicios API

Todas las llamadas API están centralizadas en archivos de servicio con manejo consistente de errores:

```typescript
async function fetchData<T>(url: string, options: RequestOptions = {}): Promise<ApiResponse<T>> {
  const authToken = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(authToken && { 'Authorization': `Bearer ${authToken}` }),
  };

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
    });

    const json = await response.json().catch(() => ({}));
    
    if (!response.ok) {
      return { success: false, message: json.message || response.statusText };
    }
    
    return {
      success: true,
      message: json.message || 'Éxito',
      data: json.data,
    };
  } catch (error: any) {
    return { success: false, message: error.message || 'Error de red' };
  }
}
```

## Funcionalidades Principales

### 1. Generación de Contenido con IA
- Creación automatizada de contenido para redes sociales
- Múltiples tipos de contenido: posts, captions, artículos
- Personalización de tono y estilo
- Generación de hashtags inteligentes

### 2. Agentes de IA
- Especialistas en diferentes tipos de contenido
- Asistentes entrenados para tareas específicas
- Integración con APIs de generación de contenido

### 3. Integración de Pagos
- Procesamiento seguro con Mercado Pago
- Múltiples métodos de pago
- Gestión de suscripciones
- Manejo de éxito/fallo de pagos

### 4. Gestión de Redes Sociales
- Conexión con múltiples plataformas
- Programación de publicaciones
- Análisis de rendimiento
- Gestión de múltiples cuentas

### 5. Generación de Imágenes
- Creación de imágenes con IA
- Múltiples estilos y formatos
- Manipulación de canvas
- Exportación en diversos formatos

### 6. Programación de Contenido
- Calendario visual de contenido
- Programación automática
- Gestión de horarios por plataforma
- Reprogramación mediante arrastrar y soltar

## Despliegue

### Construcción para Producción

```bash
npm run build
```

Esto genera una construcción optimizada para producción en el directorio `dist/`.

### Variables de Entorno para Producción

Asegúrate de configurar las siguientes variables para producción:

- `VITE_API_BASE_URL` - Endpoint de la API backend
- `VITE_FIREBASE_*` - Configuración de Firebase
- `VITE_MERCADOPAGO_PUBLIC_KEY` - Integración de pagos
- `VITE_ENVIRONMENT=production`

### Despliegue en Vercel

El proyecto incluye `vercel.json` para despliegue sin problemas en Vercel con configuración de enrutamiento apropiada.

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

## Guía para Desarrolladores

### Estándares de Código

- **TypeScript** - Verificación de tipos estricta habilitada
- **ESLint** - Calidad y consistencia del código
- **Nomenclatura de componentes** - PascalCase para componentes, camelCase para funciones
- **Nomenclatura de archivos** - camelCase para utilidades, PascalCase para componentes

### Patrones de Componentes

```typescript
interface ComponentProps {
  // Props con tipos TypeScript apropiados
}

export const Component: React.FC<ComponentProps> = ({ prop1, prop2 }) => {
  // Hooks de stores Zustand
  const { data, loading, error } = useStore();
  
  // Estado local si es necesario
  const [localState, setLocalState] = useState();
  
  // Efectos
  useEffect(() => {
    // Efectos secundarios
  }, [dependencies]);
  
  // Manejadores de eventos
  const handleAction = useCallback(() => {
    // Lógica de acción
  }, [dependencies]);
  
  // Renderizado
  return (
    <div className="tailwind-classes">
      {/* JSX del componente */}
    </div>
  );
};
```

### Sistema de Estilos

La aplicación utiliza Tailwind CSS con un sistema de diseño personalizado:

- **Paleta de colores** - Primary, secondary, success, warning, error, neutral
- **Sombras personalizadas** - Variantes card, button, hero-button
- **Tipografía** - Tamaños de texto y espaciado consistentes
- **Animaciones** - Efectos pulse y transición personalizados

### Optimización de Rendimiento

- **División de código** - División automática de código de Vite
- **Tree shaking** - Para código no utilizado
- **Importaciones dinámicas** - Para dependencias grandes
- **Optimización de estado** - Persistencia selectiva con Zustand

## Resolución de Problemas

### Problemas Comunes

1. **Errores de Autenticación Firebase**
   - Verificar variables de entorno
   - Comprobar configuración del proyecto Firebase
   - Verificar dominios autorizados

2. **Problemas de Conexión API**
   - Verificar URL del backend y configuración CORS
   - Comprobar que el backend esté ejecutándose
   - Verificar tokens de autenticación

3. **Fallos en la Construcción**
   - Ejecutar `npm run lint` para verificar errores
   - Verificar tipos TypeScript
   - Comprobar dependencias faltantes

4. **Integración de Pagos**
   - Verificar credenciales de Mercado Pago
   - Confirmar modo sandbox/producción
   - Revisar configuración de webhooks

### Comandos de Depuración

```bash
# Verificar variables de entorno
npm run dev -- --debug

# Analizar tamaño del bundle
npm run build -- --analyze

# Verificar errores TypeScript
npx tsc --noEmit

# Linter de código
npm run lint
```

### Herramientas de Depuración

- React Developer Tools
- Zustand DevTools
- Emulador Firebase Auth (para desarrollo)
- Pestaña Network para depuración de API

## Contribución

### Flujo de Trabajo Git

1. Crear rama de feature desde main
2. Implementar cambios con commits apropiados
3. Probar localmente
4. Enviar pull request
5. Revisión de código y merge

### Lista de Verificación para Revisión de Código

-  Los tipos TypeScript están definidos correctamente
-  Los componentes siguen patrones establecidos
-  El manejo de errores está implementado
-  Los estados de carga están manejados
-  El diseño responsivo se mantiene
-  Se cumplen los estándares de accesibilidad

### Consideraciones de Seguridad

- Los tokens Firebase se validan del lado del servidor
- Los tokens JWT tienen tiempos de expiración
- Los datos sensibles no se almacenan en localStorage
- HTTPS se aplica en producción
- Validación de entrada tanto en cliente como servidor

## Lista de Verificación de Configuración

### Configuración Inicial
-  Copiar `.env.example` a `.env`
-  Configurar proyecto Firebase y credenciales
-  Configurar cuenta desarrollador Mercado Pago
-  Configurar URL base API
-  Probar flujo de autenticación

### Desarrollo
-  Instalar extensiones VS Code recomendadas
-  Configurar ESLint y TypeScript
-  Configurar base de datos/API de desarrollo
-  Probar todas las variables de entorno
### Producción
-  Crear proyecto Firebase de producción
-  Configurar endpoints API de producción
-  Configurar claves Mercado Pago de producción
-  Configurar plataforma de despliegue
-  Probar construcción de producción localmente

