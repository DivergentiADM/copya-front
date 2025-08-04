import React, { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { useUserStore } from '../stores/userStore';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import ClearUser from '@/components/ClearUser';

interface Reference {
  web: string;
  descripcion: string;
}

interface OnboardingData {
  name: string;
  email?: string;
  profilePicture?: string;
  agenteID: string;

  businessName: string;
  industry: string;
  website: string;
  description: string;
  bio: string;
  targetAudience: string;

  referencias: Reference[];
  competenciaDirecta: Reference[];

  brandPrimary?: string;
  brandSecondary?: string;
  brandAccent?: string;

  publishingDays: string[];
  publishingTime: string;
  timezone: string;
  contentTypes: string[];

  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
}

export const OnboardingForm: React.FC = () => {
  const { user, updateProfile, loading, error, fetchUserProfile } = useUserStore();
  const navigate = useNavigate();
  const defaultAgentID = '687ef255e84bb0747617f4c4';
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!user) fetchUserProfile();
  }, [user, fetchUserProfile]);

  const { register, handleSubmit, setValue, control, formState: { errors } } = useForm<OnboardingData>({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      profilePicture: user?.profilePicture || '',
      agenteID: defaultAgentID,

      businessName: user?.businessInfo?.name || '',
      industry: user?.businessInfo?.industry || '',
      website: user?.businessInfo?.website || '',
      description: user?.businessInfo?.description || '',
      bio: user?.businessInfo?.bio || '',
      targetAudience: user?.businessInfo?.targetAudience || '',

      referencias: user?.businessInfo?.referencias || [{ web: '', descripcion: '' }],
      competenciaDirecta: user?.businessInfo?.competenciaDirecta || [{ web: '', descripcion: '' }],

      brandPrimary: user?.businessInfo?.brandColors?.primary || '#007bff',
      brandSecondary: user?.businessInfo?.brandColors?.secondary || '#6c757d',
      brandAccent: user?.businessInfo?.brandColors?.accent || '#28a745',

      publishingDays: user?.preferences?.publishingDays || [],
      publishingTime: user?.preferences?.publishingTime || '09:00',
      timezone: user?.preferences?.timezone || 'UTC',
      contentTypes: user?.preferences?.contentTypes || [],

      notifications: {
        email: user?.preferences?.notifications.email ?? true,
        push:  user?.preferences?.notifications.push  ?? true,
        sms:   user?.preferences?.notifications.sms   ?? false,
      }
    }
  });

  // Field arrays for dynamic lists
  const { fields: refFields, append: appendRef } = useFieldArray({ control, name: 'referencias' });
  const { fields: compFields, append: appendComp } = useFieldArray({ control, name: 'competenciaDirecta' });

  useEffect(() => {
    if (user) {
      setValue('name', user.name || '');
      setValue('email', user.email || '');
      setValue('profilePicture', user.profilePicture || '');
      setValue('agenteID', defaultAgentID);

      setValue('businessName', user.businessInfo?.name || '');
      setValue('industry', user.businessInfo?.industry || '');
      setValue('website', user.businessInfo?.website || '');
      setValue('description', user.businessInfo?.description || '');
      setValue('bio', user.businessInfo?.bio || '');
      setValue('targetAudience', user.businessInfo?.targetAudience || '');

      setValue('referencias', user.businessInfo?.referencias || [{ web: '', descripcion: '' }]);
      setValue('competenciaDirecta', user.businessInfo?.competenciaDirecta || [{ web: '', descripcion: '' }]);

      setValue('brandPrimary', user.businessInfo?.brandColors.primary || '#007bff');
      setValue('brandSecondary', user.businessInfo?.brandColors.secondary || '#6c757d');
      setValue('brandAccent', user.businessInfo?.brandColors.accent || '#28a745');

      setValue('publishingDays', user.preferences?.publishingDays || []);
      setValue('publishingTime', user.preferences?.publishingTime || '09:00');
      setValue('timezone', user.preferences?.timezone || 'UTC');
      setValue('contentTypes', user.preferences?.contentTypes || []);
      setValue('notifications', {
        email: user.preferences?.notifications.email ?? true,
        push:  user.preferences?.notifications.push  ?? true,
        sms:   user.preferences?.notifications.sms   ?? false,
      });
    }
  }, [user, setValue]);

  // Show global errors
  useEffect(() => {
    if (error) {
      toast.error('Error en la operación', {
        description: error,
        duration: 5000,
        action: { label: 'Cerrar', onClick: () => toast.dismiss() },
      });
    }
  }, [error]);

  const onSubmit = async (data: OnboardingData) => {
    setIsSubmitting(true);
    const loadingToastId = toast.loading('Guardando tu perfil...', { description: 'Esto puede tomar unos segundos' });

    try {
      const profileData = {
        name: data.name,
        email: data.email,
        profilePicture: data.profilePicture,
        agenteID: data.agenteID,
        businessInfo: {
          name: data.businessName,
          industry: data.industry,
          website: data.website,
          description: data.description,
          bio: data.bio,
          targetAudience: data.targetAudience,
          referencias: data.referencias,
          competenciaDirecta: data.competenciaDirecta,
          brandColors: {
            primary: data.brandPrimary,
            secondary: data.brandSecondary,
            accent: data.brandAccent
          }
        },
        needsProfileCompletion: false,
        preferences: {
          publishingDays: data.publishingDays.map(d => d.toLowerCase()),
          publishingTime: data.publishingTime,
          timezone: data.timezone,
          contentTypes: data.contentTypes.map(t => t.toLowerCase().replace(/ /g, '_')),
          notifications: data.notifications
        }
      };

      const response = await updateProfile(profileData);
      toast.dismiss(loadingToastId);

      if (response.success && response.data) {
        toast.success('Perfil actualizado correctamente', {
          description: response.message || 'Redirigiendo al dashboard...',
          duration: 2000,
        });
        setTimeout(() => navigate('/dashboard'), 2000);
      } else {
        toast.error('Error al guardar el perfil', {
          description: response.message || 'Por favor intenta nuevamente',
          duration: 5000,
        });
      }

    } catch (err: any) {
      console.error('Error al actualizar perfil:', err);
      toast.dismiss(loadingToastId);
      toast.error('Error inesperado al guardar el perfil', {
        description: 'Por favor intenta nuevamente',
        duration: 5000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user) return <p>Cargando datos del usuario...</p>;

const contentTypesOptions = [
  'educativo',
  'promocional',
  'entretenimiento',
  'inspiracional',
  'noticias',
  'detrás de cámaras',
];
  const publishingDaysOptions = [
    'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sábado', 'domingo'
  ];
  const timezones = ['UTC', 'America/Bogota', 'America/Mexico_City', 'Europe/Madrid'];
{console.log('profilePicture →', user.profilePicture)}
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <ClearUser />
      <div className="w-full max-w-2xl bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-white/20">
        <h2 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Completa tu Perfil
        </h2>
        <p className="text-gray-600 text-center mb-8">Necesitamos algunos datos más para empezar.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Nombre y email (readonly) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nombre Completo</label>
            <input type="text" {...register('name')} readOnly className="w-full px-4 py-3 border rounded bg-gray-100" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input type="email" {...register('email')} readOnly className="w-full px-4 py-3 border rounded bg-gray-100" />
          </div>
          {user.profilePicture && (
           <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Foto de Perfil
            </label>
           <img
                src={user.profilePicture}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover bg-gray-200 border-2 border-red-500"
                referrerPolicy="no-referrer"
                onError={e => console.log('Error cargando img:', e.currentTarget.src)}
              />
          </div>

          )}

          {/* Información del negocio */}
          <h3 className="text-xl font-semibold text-gray-800 pt-4">Información del Negocio</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nombre de tu Negocio</label>
            <input type="text" {...register('businessName', { required: true })} className="w-full px-4 py-3 border rounded focus:ring-purple-500" />
            {errors.businessName && <p className="text-red-500 text-sm mt-1">Este campo es requerido</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Industria</label>
            <input type="text" {...register('industry', { required: true })} className="w-full px-4 py-3 border rounded focus:ring-purple-500" />
            {errors.industry && <p className="text-red-500 text-sm mt-1">Este campo es requerido</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Página Web</label>
            <input type="text" {...register('website', { required: true })} className="w-full px-4 py-3 border rounded focus:ring-purple-500" />
            {errors.website && <p className="text-red-500 text-sm mt-1">Este campo es requerido</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Descripción</label>
            <textarea {...register('description', { required: true })} rows={3} className="w-full px-4 py-3 border rounded focus:ring-purple-500"></textarea>
            {errors.description && <p className="text-red-500 text-sm mt-1">Este campo es requerido</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
            <textarea {...register('bio', { required: true })} rows={2} className="w-full px-4 py-3 border rounded focus:ring-purple-500"></textarea>
            {errors.bio && <p className="text-red-500 text-sm mt-1">Este campo es requerido</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Audiencia Objetivo</label>
            <textarea {...register('targetAudience', { required: true })} rows={2} className="w-full px-4 py-3 border rounded focus:ring-purple-500"></textarea>
            {errors.targetAudience && <p className="text-red-500 text-sm mt-1">Este campo es requerido</p>}
          </div>

          {/* Referencias */}
          <h3 className="text-xl font-semibold text-gray-800 pt-4">Referencias</h3>
          {refFields.map((field, i) => (
            <div key={field.id} className="grid grid-cols-2 gap-4 mb-2">
              <input placeholder="https://referencia.com" {...register(`referencias.${i}.web` as const, { required: true })} className="border rounded px-2 py-1" />
              <input placeholder="Descripción" {...register(`referencias.${i}.descripcion` as const)} className="border rounded px-2 py-1" />
            </div>
          ))}
          <button type="button" onClick={() => appendRef({ web: '', descripcion: '' })} className="text-purple-600">+ Añadir referencia</button>

          {/* Competencia Directa */}
          <h3 className="text-xl font-semibold text-gray-800 pt-4">Competencia Directa</h3>
          {compFields.map((field, i) => (
            <div key={field.id} className="grid grid-cols-2 gap-4 mb-2">
              <input placeholder="https://competencia.com" {...register(`competenciaDirecta.${i}.web` as const, { required: true })} className="border rounded px-2 py-1" />
              <input placeholder="Descripción" {...register(`competenciaDirecta.${i}.descripcion` as const)} className="border rounded px-2 py-1" />
            </div>
          ))}
          <button type="button" onClick={() => appendComp({ web: '', descripcion: '' })} className="text-purple-600">+ Añadir competencia</button>

          {/* Branding Colors */}
          <h3 className="text-xl font-semibold text-gray-800 pt-4">Colores de Marca (opcional)</h3>
          <div className="grid grid-cols-3 gap-4">
            <input type="color" {...register('brandPrimary')} title="Primary" />
            <input type="color" {...register('brandSecondary')} title="Secondary" />
            <input type="color" {...register('brandAccent')} title="Accent" />
          </div>

          {/* Preferencias de Contenido */}
          <h3 className="text-xl font-semibold text-gray-800 pt-4">Preferencias</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Días de Publicación</label>
            <div className="grid grid-cols-3 gap-2">
              {publishingDaysOptions.map(day => (
                <label key={day} className="inline-flex items-center">
                  <input type="checkbox" value={day} {...register('publishingDays')} className="form-checkbox h-5 w-5 text-purple-600" />
                  <span className="ml-2 capitalize">{day}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label htmlFor="publishingTime" className="block text-sm font-medium text-gray-700 mb-2">Hora de Publicación</label>
            <input id="publishingTime" type="time" {...register('publishingTime', { required: true })} className="w-full px-4 py-3 border rounded focus:ring-purple-500" />
            {errors.publishingTime && <p className="text-red-500 text-sm mt-1">Este campo es requerido</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Zona Horaria</label>
            <select {...register('timezone')} className="w-full px-4 py-3 border rounded focus:ring-purple-500">
              {timezones.map(tz => <option key={tz} value={tz}>{tz}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tipos de Contenido</label>
            <div className="grid grid-cols-2 gap-2">
              {contentTypesOptions.map(type => (
                <label key={type} className="inline-flex items-center">
                  <input type="checkbox" value={type} {...register('contentTypes')} className="form-checkbox h-5 w-5 text-purple-600" />
                  <span className="ml-2 capitalize">{type.replace(/-/g, ' ')}</span>
                </label>
              ))}
            </div>
          </div>
         

          <button
            type="submit"
            disabled={loading || isSubmitting}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading || isSubmitting ? 'Guardando...' : 'Guardar y Continuar'}
          </button>
        </form>
      </div>
    </div>
  );
};
