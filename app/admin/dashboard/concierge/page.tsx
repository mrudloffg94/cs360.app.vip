'use client'

import { useState } from 'react'
import { useApp } from '@/lib/context'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

import {
  Headphones,
  Phone,
  Mail,
  Clock,
  Send,
  Star,
  MessageCircle,
  Sparkles,
} from 'lucide-react'

import { cn } from '@/lib/utils'

interface Message {
  id: string
  content: string
  timestamp: string
  isFromConcierge: boolean
}

const mockMessages: Message[] = [
  {
    id: '1',
    content:
      'Buenos días Sebastián, su Porsche Cayenne ya está listo para retiro.',
    timestamp: '10:30',
    isFromConcierge: true,
  },
  {
    id: '2',
    content: 'Perfecto, gracias María Fernanda.',
    timestamp: '10:45',
    isFromConcierge: false,
  },
]

export default function ConciergePage() {
  const { user, loading, isBlackExperience } = useApp()

  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [newMessage, setNewMessage] = useState('')

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      timestamp: new Date().toLocaleTimeString('es-CL', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      isFromConcierge: false,
    }

    setMessages([...messages, message])
    setNewMessage('')
  }

  // 🔴 LOADING STATE (CRÍTICO)
  if (loading) {
    return <div className="p-6">Cargando concierge...</div>
  }

  // 🔴 NO USER STATE (CONTROLADO)
  if (!user) {
    return <div className="p-6">No hay sesión activa</div>
  }

  const initials = (user.concierge || 'CC')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          Concierge CS360
        </h1>
        <p className="text-muted-foreground">
          Tu canal de comunicación exclusivo
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* CHAT */}
        <div className="lg:col-span-2">
          <Card className="h-[600px] flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>

                <div>
                  <p className="font-medium">{user.concierge}</p>
                  <p className="text-sm text-green-500">En línea</p>
                </div>

                {isBlackExperience && (
                  <div className="ml-auto flex items-center gap-2 text-accent">
                    <Sparkles className="h-4 w-4" />
                    <span className="text-sm">Black</span>
                  </div>
                )}
              </div>
            </CardHeader>

            <CardContent className="flex-1 overflow-y-auto space-y-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={cn(
                    'flex',
                    m.isFromConcierge ? 'justify-start' : 'justify-end'
                  )}
                >
                  <div
                    className={cn(
                      'px-4 py-2 rounded-xl max-w-[80%]',
                      m.isFromConcierge
                        ? 'bg-secondary'
                        : 'bg-accent text-white'
                    )}
                  >
                    <p className="text-sm">{m.content}</p>
                    <p className="text-xs opacity-60">{m.timestamp}</p>
                  </div>
                </div>
              ))}
            </CardContent>

            <div className="p-4 border-t flex gap-2">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Escribe un mensaje..."
              />

              <Button onClick={handleSendMessage}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        </div>

        {/* INFO */}
        <div className="space-y-6">
          <Card>
            <CardContent className="p-6 text-center">
              <Avatar className="h-20 w-20 mx-auto mb-3">
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>

              <h3 className="font-semibold">{user.concierge}</h3>
              <p className="text-sm text-muted-foreground">
                Ejecutivo Premium
              </p>

              <div className="flex justify-center mt-3">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className="h-4 w-4 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                mfruiz@cs360.vip
              </div>

              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                +56 9 8765 4321
              </div>

              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Lun - Vie 9:00 - 19:00
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}