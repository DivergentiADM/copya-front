import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useUserStore } from '../stores/userStore';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner'; // Importación de Sonner para toasts
import ClearUser from '@/components/ClearUser';

interface OnboardingData {
  name: string;
  email?: string;
  profilePicture?: string;
  businessName: string;
  industry: string;
  website: string;
  description: string;
  bio: string;
  targetAudience: string;
  publishingDays: string[];
  publishingTime: string;
  contentTypes: string[];
}

export const OnboardingForm: React.FC = () => {
  const { user, updateProfile, loading, error, fetchUserProfile } = useUserStore();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!user) {
      fetchUserProfile();
    }
  }, [user, fetchUserProfile]);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<OnboardingData>({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      profilePicture: user?.profilePicture || '',
      businessName: user?.businessInfo?.name || '',
      industry: user?.businessInfo?.industry || '',
      website: user?.businessInfo?.website || '',
      description: user?.businessInfo?.description || '',
      bio: user?.businessInfo?.bio || '',
      targetAudience: user?.businessInfo?.targetAudience || '',
      publishingDays: user?.preferences?.publishingDays || [],
      publishingTime: user?.preferences?.publishingTime || '09:00',
      contentTypes: user?.preferences?.contentTypes || [],
    },
  });

  useEffect(() => {
    if (user) {
      setValue('name', user.name || '');
      setValue('email', user.email || '');
      setValue('profilePicture', user.profilePicture || '');
      setValue('businessName', user.businessInfo?.name || '');
      setValue('industry', user.businessInfo?.industry || '');
      setValue('website', user.businessInfo?.website || '');
      setValue('description', user.businessInfo?.description || '');
      setValue('bio', user.businessInfo?.bio || '');
      setValue('targetAudience', user.businessInfo?.targetAudience || '');
      setValue('publishingDays', user.preferences?.publishingDays || []);
      setValue('publishingTime', user.preferences?.publishingTime || '09:00');
      setValue('contentTypes', user.preferences?.contentTypes || []);
    }
  }, [user, setValue]);

  // Mostrar errores globales con toast
  useEffect(() => {
    if (error) {
      toast.error('Error en la operación', {
        description: error,
        duration: 5000,
        action: {
          label: 'Cerrar',
          onClick: () => toast.dismiss(),
        },
      });
    }
  }, [error]);

  const onSubmit = async (data: OnboardingData) => {
  setIsSubmitting(true);

  const loadingToastId = toast.loading('Guardando tu perfil...', {
    description: 'Esto puede tomar unos segundos',
  });

  try {
    const profileData = {
      name: data.name,
      email: data.email,
      profilePicture: data.profilePicture,
      businessInfo: {
        name: data.businessName,
        industry: data.industry,
        website: data.website,
        description: data.description,
        bio: data.bio,
        targetAudience: data.targetAudience,
      },
      agenteID: '687ef16ce84bb0747617f4ba',
      needsProfileCompletion: false,
      preferences: {
        publishingDays: data.publishingDays.map((day) => day.toLowerCase()),
        publishingTime: data.publishingTime,
        contentTypes: data.contentTypes.map((type) =>
          type.toLowerCase().replace(/ /g, '_')
        ),
      },
    };

    const response = await updateProfile(profileData);
   
    toast.dismiss(loadingToastId);

    if (response.success && response.data) {
      toast.success('Perfil actualizado correctamente', {
        description: response.message || 'Redirigiendo al dashboard...',
        duration: 2000,
      });

      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } else {
      toast.error('Error al guardar el perfil', {
        description: response.message || 'Por favor intenta nuevamente',
        duration: 5000,
      });
    }

  } catch (error) {
    console.error('Error al actualizar perfil:', error);
    toast.dismiss(loadingToastId);
    toast.error('Error inesperado al guardar el perfil', {
      description: 'Por favor intenta nuevamente',
      duration: 5000,
    });
  } finally {
    setIsSubmitting(false);
  }
};


  if (!user) {
    return <p>Cargando datos del usuario...</p>;
  }

  const contentTypesOptions = [
    'educational',
    'promotional',
    'entertainment',
    'inspirational',
    'news',
    'behind-the-scenes',
  ];

  const publishingDaysOptions = [
    'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sábado', 'domingo'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
         <ClearUser/>
      <div className="w-full max-w-2xl bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-white/20">
        <h2 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Completa tu Perfil
        </h2>

        <p className="text-gray-600 text-center mb-8">Necesitamos algunos datos más para empezar.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Nombre Completo</label>
            <input
              type="text"
              id="name"
              {...register('name')}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
              readOnly
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Dirección de Email</label>
            <input
              type="email"
              id="email"
              {...register('email')}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
              readOnly
            />
          </div>

          {user?.profilePicture && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Foto de Perfil</label>
              <img src={user.profilePicture} alt="Profile" className="w-20 h-20 rounded-full object-cover" />
            </div>
          )}

          <h3 className="text-xl font-semibold text-gray-800 pt-4">Información del Negocio</h3>
          <div>
            <label htmlFor="businessName" className="block text-sm font-medium text-gray-700 mb-2">Nombre de tu Negocio</label>
            <input
              type="text"
              id="businessName"
              {...register('businessName', { required: 'El nombre del negocio es requerido' })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              placeholder="Ej. Mi Agencia Digital"
            />
            {errors.businessName && <p className="text-red-500 text-sm mt-1">{errors.businessName.message}</p>}
          </div>
        
          <div>
            <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-2">Industria</label>
            <input
              type="text"
              id="industry"
              {...register('industry', { required: 'La industria es requerida' })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              placeholder="Ej. Marketing Digital"
            />
            {errors.industry && <p className="text-red-500 text-sm mt-1">{errors.industry.message}</p>}
          </div>
          <div>
            <label htmlFor="website" className="block text-sm font-medium text-gray-700 mb-2">Página Web</label>
            <input
              type="text"
              id="website"
              {...register('website', { required: 'El website es requerido' })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              placeholder="Ej. https://"
            />
            {errors.website && <p className="text-red-500 text-sm mt-1">{errors.website.message}</p>}
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">Descripción del Negocio</label>
            <textarea
              id="description"
              {...register('description', { required: 'La descripción es requerida' })}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              placeholder="Describe brevemente tu negocio y lo que haces."
            ></textarea>
            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
          </div>

          <div>
            <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2">Bio (para perfiles sociales)</label>
            <textarea
              id="bio"
              {...register('bio', { required: 'La biografía es requerida' })}
              rows={2}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              placeholder="Una biografía corta para tus perfiles de redes sociales."
            ></textarea>
            {errors.bio && <p className="text-red-500 text-sm mt-1">{errors.bio.message}</p>}
          </div>

          <div>
            <label htmlFor="targetAudience" className="block text-sm font-medium text-gray-700 mb-2">Audiencia Objetivo</label>
            <textarea
              id="targetAudience"
              {...register('targetAudience', { required: 'La audiencia objetivo es requerida' })}
              rows={2}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              placeholder="Describe a tu audiencia ideal (demografía, intereses, etc.)."
            ></textarea>
            {errors.targetAudience && <p className="text-red-500 text-sm mt-1">{errors.targetAudience.message}</p>}
          </div>

          <h3 className="text-xl font-semibold text-gray-800 pt-4">Preferencias de Contenido</h3>
          <div>
            <label htmlFor="publishingDays" className="block text-sm font-medium text-gray-700 mb-2">Días de Publicación Preferidos</label>
            <div className="grid grid-cols-3 gap-2">
              {publishingDaysOptions.map(day => (
                <label key={day} className="inline-flex items-center">
                  <input
                    type="checkbox"
                    value={day}
                    {...register('publishingDays')}
                    className="form-checkbox h-5 w-5 text-purple-600"
                  />
                  <span className="ml-2 text-gray-700 capitalize">{day}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="publishingTime" className="block text-sm font-medium text-gray-700 mb-2">Hora de Publicación Preferida</label>
            <input
              type="time"
              id="publishingTime"
              {...register('publishingTime', { required: 'La hora de publicación es requerida' })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
            />
            {errors.publishingTime && <p className="text-red-500 text-sm mt-1">{errors.publishingTime.message}</p>}
          </div>

          <div>
            <label htmlFor="contentTypes" className="block text-sm font-medium text-gray-700 mb-2">Tipos de Contenido Preferidos</label>
            <div className="grid grid-cols-2 gap-2">
              {contentTypesOptions.map(type => (
                <label key={type} className="inline-flex items-center">
                  <input
                    type="checkbox"
                    value={type}
                    {...register('contentTypes')}
                    className="form-checkbox h-5 w-5 text-purple-600"
                  />
                  <span className="ml-2 text-gray-700 capitalize">{type}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || isSubmitting}
            className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-lg font-medium hover:from-purple-600 hover:to-blue-600 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading || isSubmitting ? 'Guardando...' : 'Guardar y Continuar'}
          </button>
        </form>
      </div>
    </div>
  );
};