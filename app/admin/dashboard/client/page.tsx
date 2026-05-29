'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

import {
  Card,
  CardContent,
} from '@/components/ui/card'

import {
  Users,
  Car,
  ClipboardList,
  TrendingUp,
  Search,
  Filter,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight,
  Circle,
} from 'lucide-react'

import { cn } from '@/lib/utils'

const mockAdminRequests = [
  {
    id: '1',
    client: 'Cliente Premium',
    type: 'Mantención',
    title: 'Servicio de frenos Mercedes GLE',
    status: 'En proceso',
    priority: 'Alta',
    assignedTo: 'María Fernanda Ruiz',
  },
  {
    id: '2',
    client: 'Cliente Black',
    type: 'Transferencia',
    title: 'Transferencia BMW X7',
    status: 'Pendiente',
    priority: 'Normal',
    assignedTo: 'Juan Pablo Soto',
  },
]

export default function ClientAdminPage() {
  const supabase = createClient()

  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [clients, setClients] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    let isMounted = true

    async function loadData() {
      try {
        setLoading(true)

        // 1. AUTH
        const { data: authData, error: authError } =
          await supabase.auth.getUser()

        const authUser = authData?.user

        if (authError || !authUser) {
          if (isMounted) {
            setUser(null)
            setClients([])
            setLoading(false)
          }
          return
        }

        // 2. PROFILE
        const { data: profile, error: profileError } =
          await supabase
            .from('profiles')
            .select('*')
            .eq('id', authUser.id)
            .single()

        if (profileError || !profile) {
          console.error(profileError)

          if (isMounted) {
            setUser(authUser)
            setClients([])
            setLoading(false)
          }
          return
        }

        // 3. SET STATE
        if (isMounted) {
          setUser(authUser)

          setClients([
            {
              id: profile.id,
              name: profile.full_name || 'Usuario',
              email: profile.email,
              plan: profile.plan || 'Essential',
              vehicles: 1,
              status: 'Activo',
              lastActivity: new Date().toISOString(),
            },
          ])

          setLoading(false)
        }
      } catch (err) {
        console.error('Load error:', err)

        if (isMounted) {
          setUser(null)
          setClients([])
          setLoading(false)
        }
      }
    }

    loadData()

    return () => {
      isMounted = false
    }
  }, [])

  // LOADING STATE
  if (loading) {
    return <div className="p-6">Cargando panel...</div>
  }

  // NO USER
  if (!user) {
    return <div className="p-6">No hay sesión activa</div>
  }

  const clientName =
    clients?.[0]?.name || user?.email || 'Usuario'

  const stats = [
    {
      label: 'Clientes activos',
      value: clients.length.toString(),
      change: '+100%',
      trend: 'up',
      icon: Users,
    },
    {
      label: 'Vehículos gestionados',
      value: '1',
      change: '+100%',
      trend: 'up',
      icon: Car,
    },
    {
      label: 'Solicitudes activas',
      value: mockAdminRequests.length.toString(),
      change: '+10%',
      trend: 'up',
      icon: ClipboardList,
    },
    {
      label: 'Ingresos mensuales',
      value: '$0',
      change: '0%',
      trend: 'up',
      icon: TrendingUp,
    },
  ]

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          Panel de Administración
        </h1>

        <p className="text-muted-foreground">
          Bienvenido {clientName}
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon

          return (
            <Card
              key={stat.label}
              className="border-border/50 bg-card/50 backdrop-blur-sm"
            >
              <CardContent className="p-4">

                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-muted-foreground" />
                  </div>

                  <div
                    className={cn(
                      'flex items-center gap-1 text-sm',
                      stat.trend === 'up'
                        ? 'text-green-400'
                        : 'text-red-400'
                    )}
                  >
                    {stat.change}
                  </div>
                </div>

                <div className="mt-3">
                  <p className="text-2xl font-semibold text-foreground">
                    {stat.value}
                  </p>

                  <p className="text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </div>

              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* CLIENT LIST */}
      <div className="space-y-3">

        <input
          placeholder="Buscar clientes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="p-2 border rounded w-full max-w-sm"
        />

        {filteredClients.map((client) => (
          <Card key={client.id}>
            <CardContent className="p-4 flex justify-between">

              <div>
                <p className="font-medium">{client.name}</p>
                <p className="text-sm text-muted-foreground">
                  {client.email}
                </p>
              </div>

              <span className="text-sm text-muted-foreground">
                {client.plan}
              </span>

            </CardContent>
          </Card>
        ))}

      </div>

    </div>
  )
}