import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogOverlay,
  DialogPortal,
  DialogClose
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { useUserStore } from '@/stores/userStore';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// Tipos para Buyer Persona
type BusinessInfo = {
  bio: string;
  brandColors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  description: string;
  industry: string;
  logo: string | null;
  name: string;
  targetAudience: string;
  website: string;
  referencias: string[];
  competenciaDirecta: string[];
};

type Preferences = {
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
  publishingDays: string[];
  publishingTime: string;
  timezone: string;
  contentTypes: string[];
  language?: string;
};

type BuyerPersona = {
  name: string;
  email: string;
  emailVerified: boolean;
  businessInfo: BusinessInfo;
  preferences: Preferences;
};

interface ProfileProps {
  user?: any;
  buyerPersona?: BuyerPersona; // Hacer opcional
}

const DEFAULT_BUSINESS_INFO: BusinessInfo = {
  bio: '',
  brandColors: {
    primary: '#cccccc',
    secondary: '#cccccc',
    accent: '#cccccc',
  },
  description: '',
  industry: '',
  logo: null,
  name: '',
  targetAudience: '',
  website: '',
  referencias: [],
  competenciaDirecta: []
};

const DEFAULT_PREFERENCES: Preferences = {
  notifications: {
    email: false,
    push: false,
    sms: false
  },
  publishingDays: [],
  publishingTime: '09:00',
  timezone: 'UTC',
  contentTypes: [],
};

// Buyer Persona por defecto
const DEFAULT_BUYER_PERSONA: BuyerPersona = {
  name: '',
  email: '',
  emailVerified: false,
  businessInfo: DEFAULT_BUSINESS_INFO,
  preferences: DEFAULT_PREFERENCES
};

export const Profile = () => {
  const authToken = localStorage.getItem('token');
  const [isLoading, setIsLoading] = useState(true);
  const { user: authUser } = useUserStore();
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [user, setUser] = useState<any>({}); // Objeto vacío para prevenir errores
  const [buyerPersona,setBuyerPersona] = useState<any>({})
  console.log(buyerPersona);
  
  // Usar buyerPersona por defecto si es undefined
  const safeBuyerPersona = buyerPersona || DEFAULT_BUYER_PERSONA;
  console.log(safeBuyerPersona.name);
  
  useEffect(() => {
    const fetchUserProfile = async () => {
      if (!authUser || !authUser.id) {
        setIsLoading(false);
        return;
      }
      
      try {
        setIsLoading(true);
        const response = await fetch(`${API_BASE_URL}/user/profile/${authUser.id}`, {
          headers: {
            'Authorization': `Bearer ${authToken}`,
            'Content-Type': 'application/json'
          }
        });
        
        if (!response.ok) {
          throw new Error('Error al cargar el perfil');
        }
       
        const userData = await response.json();
         console.log(userData);
        
        setUser(userData.user || {});
        setBuyerPersona(userData.buyerPersona|| {})
      } catch (error) {
        console.error('Error fetching user profile:', error);
        toast.error('No se pudo cargar la información del perfil');
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserProfile();
  }, [authUser, authToken]);

  const [editedBuyerPersona, setEditedBuyerPersona] = useState<BuyerPersona>(safeBuyerPersona);
  const [dialogContent, setDialogContent] = useState<{
    title: string;
    content: React.ReactNode;
  } | null>(null);

  // Función para formatear fechas
  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Función para traducir días de publicación
  const translateDays = (days: string[] = []) => {
    const dayMap: Record<string, string> = {
      monday: 'Lunes',
      tuesday: 'Martes',
      wednesday: 'Miércoles',
      thursday: 'Jueves',
      friday: 'Viernes',
      saturday: 'Sábado',
      sunday: 'Domingo',
      lunes: 'Lunes',
      martes: 'Martes',
      miercoles: 'Miércoles',
      jueves: 'Jueves',
      viernes: 'Viernes',
      sabado: 'Sábado',
      domingo: 'Domingo'
    };
    
    return days.map(day => dayMap[day.toLowerCase()] || day);
  };

  // Función para guardar cambios del buyer persona
  const handleSaveBuyerPersona = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/user/buyer-persona/${user.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${authToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(editedBuyerPersona)
      });

      if (!response.ok) {
        throw new Error('Error al actualizar el buyer persona');
      }

      toast.success('Buyer persona actualizado correctamente');
      setIsEditDialogOpen(false);
    } catch (error) {
      console.error('Error updating buyer persona:', error);
      toast.error('Error al actualizar el buyer persona');
    }
  };

  // Función para abrir diálogos
  const openDialog = (title: string, content: React.ReactNode) => {
    setDialogContent({ title, content });
  };

  // Usar valores con defaults seguros
  const businessInfo = user?.businessInfo || DEFAULT_BUSINESS_INFO;
  const preferences = user?.preferences || DEFAULT_PREFERENCES;
  const limits = user?.limits || { 
    monthlyPosts: 0, 
    aiGenerations: 0, 
    socialAccounts: 0 
  };
  
  const usage = user?.usage || { 
    currentMonthPosts: 0, 
    currentMonthGenerations: 0, 
    lastResetDate: new Date().toISOString() 
  };

  // Calcular porcentajes de uso
  const postsPercentage = limits.monthlyPosts > 0
    ? Math.min(100, Math.round((usage.currentMonthPosts / limits.monthlyPosts) * 100))
    : 0;
  
  const aiPercentage = limits.aiGenerations > 0
    ? Math.min(100, Math.round((usage.currentMonthGenerations / limits.aiGenerations) * 100))
    : 0;

  // Renderizar detalles del agente
  const renderAgentDetails = () => {
    if (!user?.agenteID) return <p className="text-subtext">No hay agente seleccionado</p>;
    
    return (
      <div className="space-y-4">
        <div>
          <h3 className="font-bold text-header-text">Información Profesional</h3>
          <p className="text-subtext">{user.agenteID.professionalProfile?.experience || 'N/A'}</p>
        </div>
        
        <div>
          <h3 className="font-bold text-header-text">Estilo de Comunicación</h3>
          <p><strong className="text-header-text">Personalidad:</strong> 
            <span className="text-subtext"> {user.agenteID.communicationStyle?.personality || 'N/A'}</span>
          </p>
          <p><strong className="text-header-text">Tono:</strong> 
            <span className="text-subtext"> {user.agenteID.communicationStyle?.tone || 'N/A'}</span>
          </p>
          <p><strong className="text-header-text">Estructura Narrativa:</strong> 
            <span className="text-subtext"> {user.agenteID.communicationStyle?.narrativeStructure || 'N/A'}</span>
          </p>
        </div>
        
        <div>
          <h3 className="font-bold text-header-text">Frases Firma</h3>
          <ul className="list-disc pl-5 text-subtext">
            {user.agenteID.communicationStyle?.signaturePhrases?.map?.(
              (phrase: string, i: number) => <li key={i}>{phrase}</li>
            ) || <li>No hay frases registradas</li>}
          </ul>
        </div>
      </div>
    );
  };

  // Renderizar detalles del plan
  const renderPlanDetails = () => {
    if (!user?.plan) return <p className="text-subtext">No hay plan seleccionado</p>;
    
    return (
      <div className="space-y-4">
        <p><strong className="text-header-text">Descripción:</strong> 
          <span className="text-subtext"> {user.plan.description || 'N/A'}</span>
        </p>
        <p><strong className="text-header-text">Precio:</strong> 
          <span className="text-subtext"> ${(user.plan.price / 1000).toFixed(3)} CLP</span>
        </p>
        
        <div>
          <h3 className="font-bold text-header-text">Ideal Para</h3>
          <ul className="list-disc pl-5 text-subtext">
            {user.plan.idealFor?.map?.((item: string, i: number) => (
              <li key={i}>{item}</li>
            )) || <li>No disponible</li>}
          </ul>
        </div>
        
        <div>
          <h3 className="font-bold text-header-text">Límites</h3>
          <ul className="list-disc pl-5 text-subtext">
            {Object.entries(user.plan.limits || {}).map(([key, value]) => (
              <li key={key}>
                <strong className="text-header-text">{key}:</strong> {value}
              </li>
            ))}
          </ul>
        </div>
        
        <div>
          <h3 className="font-bold text-header-text">Características Principales</h3>
          <ul className="list-disc pl-5 text-subtext">
            {user.plan.features?.base?.slice(0, 5).map?.((feat: any, i: number) => (
              <li key={i}><strong className="text-header-text">{feat.title}:</strong> {feat.description}</li>
            )) || <li>No hay características disponibles</li>}
          </ul>
        </div>
      </div>
    );
  };

  // Diálogo para editar buyer persona
  const renderEditBuyerPersonaDialog = () => (
    <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
      <DialogPortal>
        <DialogOverlay className="bg-black/60 backdrop-blur-md fixed inset-0 z-50 transition-opacity duration-300" />
        <DialogContent className="fixed left-[50%] top-[50%] z-50 max-w-2xl w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] bg-gradient-to-br from-white to-neutral-50 border border-neutral-200 rounded-xl shadow-2xl p-0 overflow-hidden transform transition-all duration-300 scale-[0.98] data-[state=open]:scale-100">
          <div className="absolute inset-0 bg-[url('/src/assets/card-pattern.svg')] bg-[length:100px_100px] opacity-[0.02] z-0" />
          
          <DialogHeader className="relative p-6 border-b border-neutral-200 bg-gradient-to-r from-primary-50/30 to-secondary-50/30">
            <DialogTitle className="text-2xl font-bold text-primary-800 flex items-center gap-2">
              <div className="w-2 h-8 bg-primary-500 rounded-full"></div>
              Editar Buyer Persona
            </DialogTitle>
          </DialogHeader>
          
          <div className="relative max-h-[65vh] overflow-y-auto p-6 text-neutral-700 bg-white/80 backdrop-blur-sm grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Nombre</Label>
                <Input
                  id="name"
                  value={editedBuyerPersona.name}
                  onChange={(e) => setEditedBuyerPersona({
                    ...editedBuyerPersona,
                    name: e.target.value
                  })}
                />
              </div>
              
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={editedBuyerPersona.email}
                  onChange={(e) => setEditedBuyerPersona({
                    ...editedBuyerPersona,
                    email: e.target.value
                  })}
                />
              </div>
              
              <div>
                <Label htmlFor="businessName">Nombre del Negocio</Label>
                <Input
                  id="businessName"
                  value={editedBuyerPersona.businessInfo?.name}
                  onChange={(e) => setEditedBuyerPersona({
                    ...editedBuyerPersona,
                    businessInfo: {
                      ...editedBuyerPersona.businessInfo,
                      name: e.target.value
                    }
                  })}
                />
              </div>
              
              <div>
                <Label htmlFor="industry">Industria</Label>
                <Input
                  id="industry"
                  value={editedBuyerPersona.businessInfo?.industry}
                  onChange={(e) => setEditedBuyerPersona({
                    ...editedBuyerPersona,
                    businessInfo: {
                      ...editedBuyerPersona.businessInfo,
                      industry: e.target.value
                    }
                  })}
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="website">Sitio Web</Label>
                <Input
                  id="website"
                  value={editedBuyerPersona.businessInfo?.website}
                  onChange={(e) => setEditedBuyerPersona({
                    ...editedBuyerPersona,
                    businessInfo: {
                      ...editedBuyerPersona.businessInfo,
                      website: e.target.value
                    }
                  })}
                />
              </div>
              
              <div>
                <Label htmlFor="description">Descripción</Label>
                <Textarea
                  id="description"
                  value={editedBuyerPersona.businessInfo?.description}
                  onChange={(e) => setEditedBuyerPersona({
                    ...editedBuyerPersona,
                    businessInfo: {
                      ...editedBuyerPersona.businessInfo,
                      description: e.target.value
                    }
                  })}
                />
              </div>
              
              <div>
                <Label htmlFor="targetAudience">Audiencia Objetivo</Label>
                <Textarea
                  id="targetAudience"
                  value={editedBuyerPersona.businessInfo?.targetAudience}
                  onChange={(e) => setEditedBuyerPersona({
                    ...editedBuyerPersona,
                    businessInfo: {
                      ...editedBuyerPersona.businessInfo,
                      targetAudience: e.target.value
                    }
                  })}
                />
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-3 p-6 border-t border-neutral-200">
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            <Button onClick={handleSaveBuyerPersona}>Guardar Cambios</Button>
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );

  // Renderizar sección de buyer persona
  const renderBuyerPersonaSection = () => (
    <Card className="bg-card-bg">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-header-text">Buyer Persona</CardTitle>
          <Button 
            variant="outline"
            className='bg-slate-100'
            onClick={() => setIsEditDialogOpen(true)}
          >
            Editar
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-subtext">Nombre</p>
          <p className="text-header-text">{safeBuyerPersona.name}</p>
        </div>
        
        <div>
          <p className="text-sm text-subtext">Email</p>
          <p className="text-header-text">{safeBuyerPersona.email}</p>
        </div>
        
        <div>
          <p className="text-sm text-subtext">Negocio</p>
          <p className="text-header-text">{safeBuyerPersona.businessInfo?.name || 'N/A'}</p>
        </div>
        
        <div>
          <p className="text-sm text-subtext">Industria</p>
          <p className="text-header-text">{safeBuyerPersona.businessInfo?.industry || 'N/A'}</p>
        </div>
        
        <div>
          <p className="text-sm text-subtext">Sitio Web</p>
          <a 
            href={safeBuyerPersona.businessInfo?.website} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            {safeBuyerPersona.businessInfo?.website || 'N/A'}
          </a>
        </div>
        
        <div>
          <p className="text-sm text-subtext">Descripción</p>
          <p className="text-header-text">{safeBuyerPersona.businessInfo?.description || 'N/A'}</p>
        </div>
      </CardContent>
    </Card>
  );

  // Mostrar estado de carga
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 bg-dashboard-bg">
      {/* Encabezado de perfil */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
        {user?.profilePicture ? (
          <img 
            src={user.profilePicture} 
            alt="Profile" 
            className="w-24 h-24 rounded-full object-cover border-2 border-divider"
          />
        ) : (
          <div className="bg-neutral-200 border-2 border-dashed border-divider rounded-xl w-24 h-24" />
        )}
        <div>
          <h1 className="text-3xl font-bold text-header-text">{user?.name || 'Nombre no disponible'}</h1>
          <p className="text-subtext">{user?.email || 'Email no disponible'}</p>
          <div className="flex items-center mt-2 gap-2">
            <span className={`inline-block h-3 w-3 rounded-full ${
              user?.isActive ? 'bg-green-500' : 'bg-red-500'
            }`}></span>
            <span className="text-subtext">{user?.isActive ? 'Cuenta activa' : 'Cuenta inactiva'}</span>
          </div>
        </div>
      </div>

      {/* Grid principal */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Columna 1: Información de cuenta */}
        <div className="md:col-span-1 space-y-6">
          <Card className="bg-card-bg">
            <CardHeader>
              <CardTitle className="text-header-text">Información de Cuenta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-subtext">Nombre</p>
                <p className="text-header-text">{user?.name || 'N/A'}</p>
              </div>
              
              <div>
                <p className="text-sm text-subtext">Email</p>
                <p className="text-header-text">{user?.email || 'N/A'}</p>
              </div>
              
              <div>
                <p className="text-sm text-subtext">Autenticación</p>
                <p className="text-header-text">
                  {user?.authProvider || 'N/A'} 
                  {user?.emailVerified && ' (Verificado)'}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-subtext">Rol</p>
                <p className="text-header-text">{user?.role?.name || 'N/A'}</p>
              </div>
              
              <div>
                <p className="text-sm text-subtext">Creado el</p>
                <p className="text-header-text">{formatDate(user?.createdAt)}</p>
              </div>
              
              <div>
                <p className="text-sm text-subtext">Última actividad</p>
                <p className="text-header-text">{formatDate(user?.lastActiveAt)}</p>
              </div>
              
              <div>
                <p className="text-sm text-subtext">Inicios de sesión</p>
                <p className="text-header-text">{user?.loginCount || 0} veces</p>
              </div>
            </CardContent>
          </Card>

          {renderBuyerPersonaSection()}

          <Card className="bg-card-bg">
            <CardHeader>
              <CardTitle className="text-header-text">Seguridad</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-subtext">Verificación de email</p>
                <p className={`${user?.emailVerified ? 'text-green-500' : 'text-orange-500'}`}>
                  {user?.emailVerified ? 'Completada' : 'Pendiente'}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-subtext">Autenticación en 2 pasos</p>
                <p className={`${user?.twoFactorEnabled ? 'text-green-500' : 'text-orange-500'}`}>
                  {user?.twoFactorEnabled ? 'Activada' : 'Desactivada'}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Columna 2: Información de negocio */}
        <div className="md:col-span-2 space-y-6">
          <Card className="bg-card-bg">
            <CardHeader>
              <CardTitle className="text-header-text">Información de Negocio</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="mb-4">
                    <p className="text-sm text-subtext">Nombre</p>
                    <p className="font-medium text-header-text">{businessInfo.name || 'N/A'}</p>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm text-subtext">Industria</p>
                    <p className="text-header-text">{businessInfo.industry || 'N/A'}</p>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm text-subtext">Descripción</p>
                    <p className="text-header-text">{businessInfo.description || 'N/A'}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-subtext">Audiencia Objetivo</p>
                    <p className="text-header-text">{businessInfo.targetAudience || 'N/A'}</p>
                  </div>
                </div>
                
                <div>
                  <div className="mb-4">
                    <p className="text-sm text-subtext">Sitio Web</p>
                    {businessInfo.website ? (
                      <a 
                        href={businessInfo.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-500 hover:text-blue-600 font-medium"
                      >
                        {businessInfo.website}
                      </a>
                    ) : (
                      <p className="text-header-text">N/A</p>
                    )}
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm text-subtext">Biografía</p>
                    <p className="text-header-text">{businessInfo.bio || 'N/A'}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-subtext mb-2">Colores de Marca</p>
                    <div className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div 
                          className="w-8 h-8 rounded-full border border-divider" 
                          style={{ backgroundColor: businessInfo.brandColors?.primary || '#cccccc' }}
                        />
                        <span className="text-xs mt-1 text-subtext">Primario</span>
                      </div>
                      
                      <div className="flex flex-col items-center">
                        <div 
                          className="w-8 h-8 rounded-full border border-divider" 
                          style={{ backgroundColor: businessInfo.brandColors?.secondary || '#cccccc' }}
                        />
                        <span className="text-xs mt-1 text-subtext">Secundario</span>
                      </div>
                      
                      <div className="flex flex-col items-center">
                        <div 
                          className="w-8 h-8 rounded-full border border-divider" 
                          style={{ backgroundColor: businessInfo.brandColors?.accent || '#cccccc' }}
                        />
                        <span className="text-xs mt-1 text-subtext">Acento</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card-bg">
            <CardHeader>
              <CardTitle className="text-header-text">Plan y Uso</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="mb-4">
                    <p className="text-sm text-subtext">Plan Actual</p>
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-header-text">{user?.plan?.name || 'N/A'}</p>
                      {user?.plan && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="link" 
                              size="sm"
                              className="text-purple-500 hover:text-purple-600"
                              onClick={() => openDialog(
                                'Detalles del Plan',
                                renderPlanDetails()
                              )}
                            >
                              Ver detalles
                            </Button>
                          </DialogTrigger>
                        </Dialog>
                      )}
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm text-subtext">Válido hasta</p>
                    <p className="text-header-text">{formatDate(user?.planExpiresAt)}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-subtext mb-2">Límites</p>
                    <ul className="space-y-1 text-header-text">
                      <li>Publicaciones/mes: {limits.monthlyPosts}</li>
                      <li>Generaciones IA: {limits.aiGenerations}</li>
                      <li>Cuentas sociales: {limits.socialAccounts}</li>
                    </ul>
                  </div>
                </div>
                
                <div>
                  <div className="mb-6">
                    <p className="text-sm text-subtext mb-2">Uso de Publicaciones</p>
                    <div className="flex items-center gap-2">
                      <Progress 
                        value={postsPercentage} 
                        className="flex-1 bg-neutral-200" 
                        indicatorClassName="bg-purple-500"
                      />
                      <span className="text-sm text-header-text">
                        {usage.currentMonthPosts}/{limits.monthlyPosts}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <p className="text-sm text-subtext mb-2">Uso de Generaciones IA</p>
                    <div className="flex items-center gap-2">
                      <Progress 
                        value={aiPercentage} 
                        className="flex-1 bg-neutral-200"
                        indicatorClassName="bg-blue-500"
                      />
                      <span className="text-sm text-header-text">
                        {usage.currentMonthGenerations}/{limits.aiGenerations}
                      </span>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-subtext">Último reinicio</p>
                    <p className="text-header-text">{formatDate(usage.lastResetDate)}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Preferencias del usuario */}
      <Card className="mt-6 bg-card-bg">
        <CardHeader>
          <CardTitle className="text-header-text">Preferencias</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-sm text-subtext">Agente Seleccionado</p>
              <div className="flex items-center justify-between">
                <p className="text-header-text">{user?.agenteID?.name || 'Ninguno'}</p>
                {user?.agenteID && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="link" 
                        size="sm"
                        className="text-purple-500 hover:text-purple-600"
                        onClick={() => openDialog(
                          'Detalles del Agente',
                          renderAgentDetails()
                        )}
                      >
                        Ver detalles
                      </Button>
                    </DialogTrigger>
                  </Dialog>
                )}
              </div>
            </div>
            
            <div>
              <p className="text-sm text-subtext mb-2">Idioma</p>
              <p className="text-header-text">
                {preferences.language === 'es' ? 'Español' : preferences.language || 'N/A'}
              </p>
            </div>
            
            <div>
              <p className="text-sm text-subtext mb-2">Zona Horaria</p>
              <p className="text-header-text">{preferences.timezone || 'N/A'}</p>
            </div>
            
            <div>
              <p className="text-sm text-subtext mb-2">Días de Publicación</p>
              <div className="flex justify-between items-start">
                <p className="text-header-text">
                  {preferences.publishingDays && preferences.publishingDays.length > 0
                    ? translateDays(preferences.publishingDays).slice(0, 2).join(', ') + 
                      (preferences.publishingDays.length > 2 ? '...' : '')
                    : 'N/A'}
                </p>
                {preferences.publishingDays?.length > 2 && (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="link" 
                        size="sm"
                        className="text-purple-500 hover:text-purple-600"
                        onClick={() => openDialog(
                          'Días de Publicación',
                          <div>
                            <p className="text-header-text">Días seleccionados:</p>
                            <ul className="list-disc pl-5 text-subtext">
                              {translateDays(preferences.publishingDays).map((day, i) => (
                                <li key={i}>{day}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      >
                        Ver todos
                      </Button>
                    </DialogTrigger>
                  </Dialog>
                )}
              </div>
            </div>
            
            <div>
              <p className="text-sm text-subtext mb-2">Horario de Publicación</p>
              <p className="text-header-text">{preferences.publishingTime || 'N/A'}</p>
            </div>
            
            <div>
              <p className="text-sm text-subtext mb-2">Tipos de Contenido</p>
              <p className="text-header-text">
                {preferences.contentTypes && preferences.contentTypes.length > 0
                  ? preferences.contentTypes.slice(0, 2).join(', ') + 
                    (preferences.contentTypes.length > 2 ? '...' : '')
                  : 'N/A'}
              </p>
            </div>
            
            <div>
              <p className="text-sm text-subtext mb-2">Notificaciones</p>
              <ul className="space-y-1 text-header-text">
                <li>Email: {preferences.notifications?.email ? 'Activadas' : 'Desactivadas'}</li>
                <li>Push: {preferences.notifications?.push ? 'Activadas' : 'Desactivadas'}</li>
                <li>SMS: {preferences.notifications?.sms ? 'Activadas' : 'Desactivadas'}</li>
              </ul>
            </div>
            
            <div>
              <p className="text-sm text-subtext mb-2">Perfil Completo</p>
              <p className={`font-medium ${user?.needsProfileCompletion ? 'text-orange-500' : 'text-green-500'}`}>
                {user?.needsProfileCompletion ? 'Pendiente' : 'Completado'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Diálogos */}
      {renderEditBuyerPersonaDialog()}
      
      {dialogContent && (
        <Dialog open={true} onOpenChange={() => setDialogContent(null)}>
          <DialogPortal>
            <DialogOverlay className="bg-black/60 backdrop-blur-md fixed inset-0 z-50 transition-opacity duration-300" />
            <DialogContent className="fixed left-[50%] top-[50%] z-50 max-w-2xl w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] bg-gradient-to-br from-white to-neutral-50 border border-neutral-200 rounded-xl shadow-2xl p-0 overflow-hidden transform transition-all duration-300 scale-[0.98] data-[state=open]:scale-100">
              <div className="absolute inset-0 bg-[url('/src/assets/card-pattern.svg')] bg-[length:100px_100px] opacity-[0.02] z-0" />
              
              <DialogHeader className="relative p-6 border-b border-neutral-200 bg-gradient-to-r from-primary-50/30 to-secondary-50/30">
                <DialogTitle className="text-2xl font-bold text-primary-800 flex items-center gap-2">
                  <div className="w-2 h-8 bg-primary-500 rounded-full"></div>
                  {dialogContent.title}
                </DialogTitle>
              </DialogHeader>
              
              <div className="relative max-h-[65vh] overflow-y-auto p-6 text-neutral-700 bg-white/80 backdrop-blur-sm">
                {dialogContent.content}
              </div>
            </DialogContent>
          </DialogPortal>
        </Dialog>
      )}
    </div>
  );
};