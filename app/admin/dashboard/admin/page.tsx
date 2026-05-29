'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function AdminPage() {
  const supabase = createClient()
  const router = useRouter()

  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    async function check() {
      const { data: auth } = await supabase.auth.getUser()

      if (!auth.user) {
        router.push('/login')
        return
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', auth.user.id)
        .single()

      if (profile?.role !== 'admin') {
        router.push('/dashboard')
        return
      }

      setUser(auth.user)
      setLoading(false)
    }

    check()
  }, [router])

  if (loading) return <p>Cargando...</p>

  return (
    <div className="p-10">
      <h1>Admin Panel CS360</h1>
      <p>Bienvenido {user.email}</p>
    </div>
  )
}