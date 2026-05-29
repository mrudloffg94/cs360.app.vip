'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function AdminPage() {
  const supabase = createClient()
  const router = useRouter()

  const [loading, setLoading] = useState(true)
  const [isAdmin, setIsAdmin] = useState(false)

  useEffect(() => {
    async function checkAccess() {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser()

        if (!user) {
          router.push('/login')
          return
        }

        const { data: profile, error } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single()

        if (error || !profile) {
          router.push('/dashboard')
          return
        }

        if (profile.role !== 'admin') {
          router.push('/dashboard')
          return
        }

        setIsAdmin(true)
      } catch (err) {
        console.error('Admin access error:', err)
        router.push('/dashboard')
      } finally {
        setLoading(false)
      }
    }

    checkAccess()
  }, [router])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        Verificando acceso...
      </div>
    )
  }

  if (!isAdmin) {
    return null
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Panel Admin CS360</h1>
      <p className="mt-4 text-gray-500">
        Administración y gestión interna
      </p>
    </div>
  )
}