'use client'

import { useApp } from '@/lib/context'
import { VehiclesModule } from '@/components/dashboard/modules/vehicles-module'
import { MaintenanceModule } from '@/components/dashboard/modules/maintenance-module'
import { DocumentsModule } from '@/components/dashboard/modules/documents-module'
import { RequestsModule } from '@/components/dashboard/modules/requests-module'
import { ConciergeModule } from '@/components/dashboard/modules/concierge-module'
import { BlackExperienceSummary } from '@/components/dashboard/modules/black-experience-summary'

export default function DashboardPage() {
  const { user, loading, isBlackExperience } = useApp()

  // 🔴 LOADING STATE
  if (loading) {
    return <div className="p-6">Cargando dashboard...</div>
  }

  // 🔴 NO USER STATE (controlado, no null invisible)
  if (!user) {
    return <div className="p-6">No hay sesión activa</div>
  }

  const firstName = user.name?.split(' ')?.[0] || 'Usuario'

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-foreground">
          {isBlackExperience ? 'Bienvenido' : `Hola, ${firstName}`}
        </h1>

        <p className="text-muted-foreground">
          {isBlackExperience
            ? 'Tu ecosistema automotriz está siendo gestionado de forma silenciosa.'
            : 'Aquí tienes un resumen de tu ecosistema automotriz.'}
        </p>
      </div>

      {/* Black Experience */}
      {isBlackExperience && <BlackExperienceSummary />}

      {/* Regular Dashboard */}
      {!isBlackExperience && (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <div className="lg:col-span-2 xl:col-span-2">
            <VehiclesModule />
          </div>

          <div className="xl:col-span-1">
            <ConciergeModule />
          </div>

          <div className="lg:col-span-1">
            <MaintenanceModule />
          </div>

          <div className="lg:col-span-1">
            <DocumentsModule />
          </div>

          <div className="lg:col-span-2 xl:col-span-1">
            <RequestsModule />
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          Plan {user.plan} — Gestión activa
        </p>
      </div>
    </div>
  )
}