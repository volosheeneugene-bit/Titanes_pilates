'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  LogOut, ChevronDown, Shield, User as UserIcon,
  Plus, Calendar, Clock, MapPin, CheckCircle, XCircle,
  AlertTriangle, ArrowLeft, Wallet, BookOpen, Activity,
  Minus, ChevronRight, Send, Phone,
} from 'lucide-react'

type Role = 'client' | 'trainer' | 'admin'

interface RoleConfig {
  label: string
  displayName: string
  initials: string
}

const ROLE_CONFIG: Record<Role, RoleConfig> = {
  client: { label: 'Client (Eren)', displayName: 'Eren Jaeger', initials: 'EJ' },
  trainer: { label: 'Trainer (Levi)', displayName: 'Captain Levi', initials: 'CL' },
  admin: { label: 'Admin (Erwin)', displayName: 'Erwin Smith', initials: 'ES' },
}

const ROLES: Role[] = ['client', 'trainer', 'admin']

/* ─── Dashboard Types & Data ─── */
type ClientTabId = 'assign' | 'operations' | 'wallet'
type TrainerTabId = 'ops' | 'schedule' | 'profile'
type AdminTabId = 'monitoring' | 'directory' | 'leads'

type ClassStatus = 'scheduled' | 'completed' | 'cancelled'

interface MockClass {
  id: string
  title: string
  trainerId: string
  trainer: string
  time: string
  capacity: number
  bookedCount: number
  status: ClassStatus
}

interface HistoryBooking {
  id: string
  date: string
  className: string
  trainer: string
  status: 'attended' | 'missed'
}

interface Transaction {
  id: string
  date: string
  type: 'credit' | 'debit'
  amount: number
  description: string
}

interface MockUser {
  id: string
  name: string
  initials: string
  role: 'client' | 'trainer' | 'admin'
  balance: number
  rank: string
  specialty?: string
  bio?: string
}

interface MockBooking {
  id: string
  classId: string
  userId: string
  status: 'booked' | 'attended' | 'missed' | 'cancelled'
}

interface MockLead {
  id: string
  name: string
  phone: string
  status: 'new' | 'in_progress' | 'enrolled'
  createdAt: string
}

const INITIAL_CLASSES: MockClass[] = [
  { id: 'c1', title: 'Wall Rose Core Stability', trainerId: 't-levi', trainer: 'Captain Levi', time: 'Today, 18:00', capacity: 6, bookedCount: 4, status: 'scheduled' },
  { id: 'c2', title: 'Vertical Maneuvering Mobility', trainerId: 't-sasha', trainer: 'Sasha Blouse', time: 'Tomorrow, 10:00', capacity: 8, bookedCount: 2, status: 'scheduled' },
  { id: 'c3', title: 'Regiment Stamina Matwork', trainerId: 't-mikasa', trainer: 'Mikasa Ackerman', time: 'Tomorrow, 14:00', capacity: 6, bookedCount: 6, status: 'scheduled' },
  { id: 'c4', title: 'Titan Strength Flow', trainerId: 't-levi', trainer: 'Captain Levi', time: 'Thu, 08:00', capacity: 6, bookedCount: 1, status: 'scheduled' },
  { id: 'c5', title: 'ODM Core Conditioning', trainerId: 't-hange', trainer: 'Hange Zoe', time: 'Fri, 18:00', capacity: 8, bookedCount: 3, status: 'scheduled' },
]

const INITIAL_USERS: MockUser[] = [
  { id: 'u-eren', name: 'Eren Jaeger', initials: 'EJ', role: 'client', balance: 6, rank: 'Recruit' },
  { id: 'u-mikasa', name: 'Mikasa Ackerman', initials: 'MA', role: 'client', balance: 6, rank: 'Recruit' },
  { id: 'u-armin', name: 'Armin Arlert', initials: 'AA', role: 'client', balance: 5, rank: 'Recruit' },
  { id: 't-levi', name: 'Captain Levi', initials: 'CL', role: 'trainer', balance: 0, rank: 'Instructor', specialty: 'Special Operations Squad Leader', bio: 'Focus on extreme core stability, agility, and military-grade stamina.' },
  { id: 't-sasha', name: 'Sasha Blouse', initials: 'SB', role: 'trainer', balance: 0, rank: 'Instructor', specialty: 'Mobility & Agility' },
  { id: 't-mikasa', name: 'Mikasa Ackerman', initials: 'MA', role: 'trainer', balance: 0, rank: 'Instructor', specialty: 'Strength & Endurance' },
  { id: 't-hange', name: 'Hange Zoe', initials: 'HZ', role: 'trainer', balance: 0, rank: 'Instructor', specialty: 'Movement Analysis' },
]

const INITIAL_BOOKINGS: MockBooking[] = [
  { id: 'b1', classId: 'c1', userId: 'u-eren', status: 'booked' },
  { id: 'b2', classId: 'c1', userId: 'u-mikasa', status: 'booked' },
  { id: 'b3', classId: 'c1', userId: 'u-armin', status: 'booked' },
]

const INITIAL_HISTORY: HistoryBooking[] = [
  { id: 'h1', date: '10.07.2026', className: 'Wall Rose Core Stability', trainer: 'Captain Levi', status: 'attended' },
  { id: 'h2', date: '07.07.2026', className: 'Vertical Maneuvering Mobility', trainer: 'Sasha Blouse', status: 'missed' },
]

const INITIAL_LEADS: MockLead[] = [
  { id: 'l1', name: 'Historia Reiss', phone: '+7 (999) 111-22-33', status: 'new', createdAt: '16.07.2026' },
  { id: 'l2', name: 'Jean Kirstein', phone: '+7 (999) 444-55-66', status: 'new', createdAt: '15.07.2026' },
  { id: 'l3', name: 'Connie Springer', phone: '+7 (999) 777-88-99', status: 'in_progress', createdAt: '14.07.2026' },
  { id: 'l4', name: 'Sasha Blouse', phone: '+7 (999) 000-11-22', status: 'enrolled', createdAt: '12.07.2026' },
]

const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 't1', date: '15.07.2026', type: 'credit', amount: 6, description: 'Initial Recruit Package' },
]

export default function DashboardPage() {
  const router = useRouter()
  const [role, setRole] = useState<Role>('client')

  const [clientBalance, setClientBalance] = useState(6)
  const [mockClasses, setMockClasses] = useState<MockClass[]>(INITIAL_CLASSES)
  const [myBookings, setMyBookings] = useState<string[]>(['c1'])
  const [historyBookings] = useState<HistoryBooking[]>(INITIAL_HISTORY)
  const [walletTransactions, setWalletTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS)
  const [mockUsers, setMockUsers] = useState<MockUser[]>(INITIAL_USERS)
  const [mockBookings, setMockBookings] = useState<MockBooking[]>(INITIAL_BOOKINGS)
  const [mockLeads, setMockLeads] = useState<MockLead[]>(INITIAL_LEADS)
  const [clientTab, setClientTab] = useState<ClientTabId>('assign')
  const [trainerTab, setTrainerTab] = useState<TrainerTabId>('ops')
  const [adminTab, setAdminTab] = useState<AdminTabId>('monitoring')
  const [showBuyModal, setShowBuyModal] = useState(false)
  const [toastMsg, setToastMsg] = useState('')
  const [toastVisible, setToastVisible] = useState(false)

  function showToast(msg: string) {
    setToastMsg(msg)
    setToastVisible(true)
    setTimeout(() => setToastVisible(false), 3000)
  }

  function handleBookClass(classId: string) {
    const cls = mockClasses.find((c) => c.id === classId)
    if (!cls) return
    setMockClasses((prev) =>
      prev.map((c) => (c.id === classId ? { ...c, bookedCount: c.bookedCount + 1 } : c)),
    )
    setMyBookings((prev) => [...prev, classId])
    setClientBalance((prev) => prev - 1)
    setMockBookings((prev) => [
      ...prev,
      { id: `b${Date.now()}`, classId, userId: 'u-eren', status: 'booked' },
    ])
    setWalletTransactions((prev) => [
      ...prev,
      {
        id: `t${Date.now()}`,
        date: new Date().toLocaleDateString('ru-RU'),
        type: 'debit',
        amount: 1,
        description: `Assigned to ${cls.title}`,
      },
    ])
    showToast(`Deployed to "${cls.title}". Report to your station!`)
  }

  function handleCancelBooking(classId: string) {
    const cls = mockClasses.find((c) => c.id === classId)
    if (!cls) return
    setMockClasses((prev) =>
      prev.map((c) => (c.id === classId ? { ...c, bookedCount: c.bookedCount - 1 } : c)),
    )
    setMyBookings((prev) => prev.filter((id) => id !== classId))
    setClientBalance((prev) => prev + 1)
    setMockBookings((prev) =>
      prev.map((b) => (b.classId === classId && b.userId === 'u-eren' ? { ...b, status: 'cancelled' } : b)),
    )
    setWalletTransactions((prev) => [
      ...prev,
      {
        id: `t${Date.now()}`,
        date: new Date().toLocaleDateString('ru-RU'),
        type: 'credit',
        amount: 1,
        description: `Retreated from ${cls.title}`,
      },
    ])
    showToast(`Retreat confirmed. Mission "${cls.title}" cancelled.`)
  }

  useEffect(() => {
    const saved = localStorage.getItem('dev_user_role') as Role | null
    if (saved && ROLES.includes(saved)) {
      setRole(saved)
    }
  }, [])

  function handleRoleChange(newRole: Role) {
    setRole(newRole)
    localStorage.setItem('dev_user_role', newRole)
  }

  function handleLogout() {
    localStorage.removeItem('dev_user_role')
    router.push('/login')
  }

  const config = ROLE_CONFIG[role]

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#0d110e' }}>
      {/* Dev Bar */}
      <div
        className="sticky top-0 z-50 border-b px-4 py-2.5"
        style={{
          backgroundColor: '#0a0f0c',
          borderColor: 'rgba(197, 168, 128, 0.15)',
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-4 w-4" style={{ color: '#c5a880' }} />
            <span
              className="text-[10px] font-semibold uppercase tracking-[0.2em]"
              style={{ color: 'rgba(244, 241, 234, 0.4)' }}
            >
              DEV MODE
            </span>
            <span
              className="hidden h-4 w-px sm:block"
              style={{ backgroundColor: 'rgba(197, 168, 128, 0.15)' }}
            />
            <span
              className="hidden text-[11px] font-medium uppercase tracking-[0.18em] sm:block"
              style={{ color: '#c5a880' }}
            >
              Active Role: {config.label}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {ROLES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleRoleChange(r)}
                className="rounded-lg border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all duration-200"
                style={{
                  borderColor:
                    role === r ? '#c5a880' : 'rgba(197, 168, 128, 0.15)',
                  backgroundColor:
                    role === r ? 'rgba(197, 168, 128, 0.12)' : 'transparent',
                  color:
                    role === r ? '#c5a880' : 'rgba(244, 241, 234, 0.5)',
                }}
              >
                {ROLE_CONFIG[r].label}
              </button>
            ))}
            <span
              className="mx-1 h-5 w-px"
              style={{ backgroundColor: 'rgba(197, 168, 128, 0.15)' }}
            />
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all duration-200"
              style={{
                color: 'rgba(244, 241, 234, 0.4)',
              }}
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Unified Header */}
      <header
        className="border-b px-4 py-4 sm:px-6"
        style={{ borderColor: 'rgba(197, 168, 128, 0.1)' }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <a href="/" className="font-serif text-base font-semibold uppercase tracking-widest sm:text-lg" style={{ color: '#f4f1ea' }}>
            <span style={{ color: '#c5a880' }}>Train</span> Like the Scouts
          </a>

          <div className="flex items-center gap-3">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-bold uppercase tracking-wide sm:h-9 sm:w-9"
              style={{
                backgroundColor: 'rgba(197, 168, 128, 0.15)',
                color: '#c5a880',
              }}
            >
              {config.initials}
            </div>
            <span
              className="hidden text-sm font-medium sm:block"
              style={{ color: '#f4f1ea' }}
            >
              {config.displayName}
            </span>
            <ChevronDown className="h-4 w-4" style={{ color: 'rgba(244, 241, 234, 0.4)' }} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        {role === 'client' && (
          <ClientDashboard
            clientBalance={clientBalance}
            mockClasses={mockClasses}
            myBookings={myBookings}
            historyBookings={historyBookings}
            walletTransactions={walletTransactions}
            clientTab={clientTab}
            setClientTab={setClientTab}
            setShowBuyModal={setShowBuyModal}
            showToast={showToast}
            handleBookClass={handleBookClass}
            handleCancelBooking={handleCancelBooking}
          />
        )}

        {/* Toast notification */}
        {toastVisible && (
          <div
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl border px-5 py-3 shadow-2xl backdrop-blur-md transition-all duration-500"
            style={{
              backgroundColor: 'rgba(19, 25, 21, 0.95)',
              borderColor: 'rgba(197, 168, 128, 0.3)',
              color: '#f4f1ea',
            }}
          >
            <div className="flex items-center gap-3">
              <CheckCircle className="h-4 w-4 shrink-0" style={{ color: '#c5a880' }} />
              <span className="text-xs font-medium uppercase tracking-[0.12em]">
                {toastMsg}
              </span>
            </div>
          </div>
        )}

        {/* Buy More Missions Modal */}
        {showBuyModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
            onClick={() => setShowBuyModal(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl border p-6 sm:p-8"
              style={{
                backgroundColor: '#131915',
                borderColor: 'rgba(197, 168, 128, 0.2)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3
                className="font-serif text-xl font-semibold uppercase tracking-tight"
                style={{ color: '#f4f1ea' }}
              >
                Purchase Missions
              </h3>
              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: 'rgba(244, 241, 234, 0.55)' }}
              >
                To purchase additional training missions, contact Command via Telegram.
              </p>
              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowBuyModal(false)}
                  className="flex-1 rounded-xl border px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    borderColor: 'rgba(197, 168, 128, 0.2)',
                    color: 'rgba(244, 241, 234, 0.6)',
                  }}
                >
                  Cancel
                </button>
                <a
                  href="#"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-200 hover:brightness-110"
                  style={{ backgroundColor: '#c5a880', color: '#0d110e' }}
                >
                  <Send className="h-3.5 w-3.5" />
                  Telegram
                </a>
              </div>
            </div>
          </div>
        )}

        {role === 'trainer' && (
          <TrainerDashboard
            mockClasses={mockClasses}
            setMockClasses={setMockClasses}
            mockUsers={mockUsers}
            setMockUsers={setMockUsers}
            mockBookings={mockBookings}
            setMockBookings={setMockBookings}
            walletTransactions={walletTransactions}
            setWalletTransactions={setWalletTransactions}
            trainerTab={trainerTab}
            setTrainerTab={setTrainerTab}
            showToast={showToast}
          />
        )}

        {role === 'admin' && (
          <AdminDashboard
            mockClasses={mockClasses}
            setMockClasses={setMockClasses}
            mockUsers={mockUsers}
            setMockUsers={setMockUsers}
            mockLeads={mockLeads}
            setMockLeads={setMockLeads}
            mockBookings={mockBookings}
            walletTransactions={walletTransactions}
            setWalletTransactions={setWalletTransactions}
            adminTab={adminTab}
            setAdminTab={setAdminTab}
            showToast={showToast}
          />
        )}
      </main>
    </div>
  )
}

/* ─── ClientDashboard Component ─── */
interface ClientDashboardProps {
  clientBalance: number
  mockClasses: MockClass[]
  myBookings: string[]
  historyBookings: HistoryBooking[]
  walletTransactions: Transaction[]
  clientTab: ClientTabId
  setClientTab: (t: ClientTabId) => void
  setShowBuyModal: (v: boolean) => void
  showToast: (msg: string) => void
  handleBookClass: (id: string) => void
  handleCancelBooking: (id: string) => void
}

function ClientDashboard({
  clientBalance, mockClasses, myBookings, historyBookings,
  walletTransactions, clientTab, setClientTab, setShowBuyModal,
  handleBookClass, handleCancelBooking,
}: ClientDashboardProps) {
  return (
    <div className="mx-auto max-w-5xl">
      {/* ── Military File ── */}
      <div
        className="mb-8 flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
        style={{
          borderColor: 'rgba(197, 168, 128, 0.15)',
          backgroundColor: 'rgba(19, 25, 21, 0.5)',
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-full text-lg font-bold uppercase tracking-wide"
            style={{
              backgroundColor: 'rgba(197, 168, 128, 0.12)',
              color: '#c5a880',
            }}
          >
            EJ
          </div>
          <div>
            <h2 className="font-serif text-xl font-semibold" style={{ color: '#f4f1ea' }}>
              Eren Jaeger
            </h2>
            <div className="mt-0.5 flex items-center gap-2">
              <span
                className="rounded-full border px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.15em]"
                style={{
                  borderColor: 'rgba(197, 168, 128, 0.2)',
                  color: '#c5a880',
                }}
              >
                Recruit
              </span>
              <span className="text-[11px]" style={{ color: 'rgba(244, 241, 234, 0.35)' }}>
                ID: SP-00419
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div
            className="flex items-center gap-3 rounded-xl border px-5 py-3"
            style={{
              borderColor: 'rgba(197, 168, 128, 0.25)',
              backgroundColor: 'rgba(197, 168, 128, 0.05)',
            }}
          >
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>
                Remaining Missions
              </p>
              <p className="font-serif text-2xl font-semibold" style={{ color: '#c5a880' }}>
                {clientBalance}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowBuyModal(true)}
              className="flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
              style={{
                borderColor: 'rgba(197, 168, 128, 0.3)',
                color: '#c5a880',
              }}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Tab Navigation ── */}
      <div
        className="mb-8 flex gap-1 rounded-xl border p-1"
        style={{
          borderColor: 'rgba(197, 168, 128, 0.1)',
          backgroundColor: 'rgba(19, 25, 21, 0.3)',
        }}
      >
        {([
          { id: 'assign' as ClientTabId, label: 'Assign to Mission', icon: Calendar },
          { id: 'operations' as ClientTabId, label: 'My Operations', icon: Activity },
          { id: 'wallet' as ClientTabId, label: 'Military Wallet', icon: Wallet },
        ]).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setClientTab(tab.id)}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 sm:text-[11px]"
            style={{
              backgroundColor: clientTab === tab.id ? 'rgba(197, 168, 128, 0.1)' : 'transparent',
              color: clientTab === tab.id ? '#c5a880' : 'rgba(244, 241, 234, 0.4)',
            }}
          >
            <tab.icon className="h-3.5 w-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Tab Content ── */}
      {clientTab === 'assign' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockClasses.map((cls) => {
            const isBooked = myBookings.includes(cls.id)
            const isFull = cls.bookedCount >= cls.capacity
            const cantBook = isBooked || isFull || clientBalance <= 0

            return (
              <div
                key={cls.id}
                className="group flex flex-col rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1"
                style={{
                  borderColor: isBooked ? 'rgba(197, 168, 128, 0.25)' : 'rgba(197, 168, 128, 0.1)',
                  backgroundColor: 'rgba(19, 25, 21, 0.5)',
                }}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold leading-snug" style={{ color: '#f4f1ea' }}>
                    {cls.title}
                  </h3>
                  {isBooked && (
                    <span
                      className="shrink-0 rounded-full border px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.12em]"
                      style={{
                        borderColor: 'rgba(197, 168, 128, 0.3)',
                        color: '#c5a880',
                        backgroundColor: 'rgba(197, 168, 128, 0.08)',
                      }}
                    >
                      Assigned
                    </span>
                  )}
                </div>

                <div className="mt-3 space-y-2 text-xs" style={{ color: 'rgba(244, 241, 234, 0.55)' }}>
                  <div className="flex items-center gap-2">
                    <UserIcon className="h-3.5 w-3.5 shrink-0" style={{ color: 'rgba(197, 168, 128, 0.5)' }} />
                    <span>{cls.trainer}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0" style={{ color: 'rgba(197, 168, 128, 0.5)' }} />
                    <span>{cls.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: 'rgba(197, 168, 128, 0.5)' }} />
                    <span>
                      Available Slots: {cls.capacity - cls.bookedCount} / {cls.capacity}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2">
                  {/* Capacity bar */}
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full" style={{ backgroundColor: 'rgba(197, 168, 128, 0.1)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${(cls.bookedCount / cls.capacity) * 100}%`,
                        backgroundColor: isFull
                          ? 'rgba(220, 80, 80, 0.6)'
                          : isBooked
                            ? '#c5a880'
                            : 'rgba(197, 168, 128, 0.4)',
                      }}
                    />
                  </div>
                  <span className="text-[10px] font-medium" style={{ color: 'rgba(244, 241, 234, 0.35)' }}>
                    {Math.round((cls.bookedCount / cls.capacity) * 100)}%
                  </span>
                </div>

                <button
                  type="button"
                  disabled={cantBook}
                  onClick={() => handleBookClass(cls.id)}
                  className="mt-4 w-full rounded-xl py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-40"
                  style={{
                    backgroundColor: isBooked
                      ? 'rgba(197, 168, 128, 0.08)'
                      : isFull
                        ? 'rgba(220, 80, 80, 0.1)'
                        : '#c5a880',
                    color: isBooked || isFull ? 'rgba(244, 241, 234, 0.5)' : '#0d110e',
                  }}
                >
                  {isBooked ? 'Already Assigned' : isFull ? 'Squad Full' : 'Deploy'}
                </button>
              </div>
            )
          })}
        </div>
      )}

      {clientTab === 'operations' && (
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Active Deployments */}
          <div>
            <h3
              className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold uppercase tracking-tight"
              style={{ color: '#f4f1ea' }}
            >
              <Activity className="h-4 w-4" style={{ color: '#c5a880' }} />
              Active Deployments
            </h3>
            {myBookings.length === 0 ? (
              <div
                className="rounded-2xl border p-6 text-center"
                style={{
                  borderColor: 'rgba(197, 168, 128, 0.08)',
                  backgroundColor: 'rgba(19, 25, 21, 0.3)',
                }}
              >
                <p className="text-sm" style={{ color: 'rgba(244, 241, 234, 0.3)' }}>
                  No active deployments. Assign to a mission.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {mockClasses
                  .filter((c) => myBookings.includes(c.id))
                  .map((cls) => (
                    <div
                      key={cls.id}
                      className="rounded-2xl border p-4 transition-all duration-200"
                      style={{
                        borderColor: 'rgba(197, 168, 128, 0.12)',
                        backgroundColor: 'rgba(19, 25, 21, 0.4)',
                      }}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="font-serif text-base font-semibold" style={{ color: '#f4f1ea' }}>
                            {cls.title}
                          </h4>
                          <p className="mt-1 text-xs" style={{ color: 'rgba(244, 241, 234, 0.5)' }}>
                            {cls.trainer} · {cls.time}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCancelBooking(cls.id)}
                          className="flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 hover:-translate-y-0.5"
                          style={{
                            borderColor: 'rgba(220, 80, 80, 0.3)',
                            color: 'rgba(220, 80, 80, 0.8)',
                          }}
                        >
                          <XCircle className="h-3 w-3" />
                          Retreat
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* Service Record */}
          <div>
            <h3
              className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold uppercase tracking-tight"
              style={{ color: '#f4f1ea' }}
            >
              <BookOpen className="h-4 w-4" style={{ color: '#c5a880' }} />
              Service Record
            </h3>
            <div className="space-y-3">
              {historyBookings.map((h) => (
                <div
                  key={h.id}
                  className="rounded-2xl border p-4"
                  style={{
                    borderColor: 'rgba(197, 168, 128, 0.1)',
                    backgroundColor: 'rgba(19, 25, 21, 0.3)',
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-serif text-base font-semibold" style={{ color: '#f4f1ea' }}>
                        {h.className}
                      </h4>
                      <p className="mt-1 text-xs" style={{ color: 'rgba(244, 241, 234, 0.5)' }}>
                        {h.trainer} · {h.date}
                      </p>
                    </div>
                    <span
                      className="shrink-0 rounded-full border px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em]"
                      style={{
                        borderColor: h.status === 'attended'
                          ? 'rgba(80, 200, 120, 0.3)'
                          : 'rgba(220, 80, 80, 0.3)',
                        color: h.status === 'attended'
                          ? 'rgba(80, 200, 120, 0.9)'
                          : 'rgba(220, 80, 80, 0.9)',
                        backgroundColor: h.status === 'attended'
                          ? 'rgba(80, 200, 120, 0.06)'
                          : 'rgba(220, 80, 80, 0.06)',
                      }}
                    >
                      {h.status === 'attended' ? 'Completed' : 'AWOL'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {clientTab === 'wallet' && (
        <div>
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em]"
            style={{
              borderColor: 'rgba(197, 168, 128, 0.15)',
              color: '#c5a880',
              backgroundColor: 'rgba(197, 168, 128, 0.05)',
            }}
          >
            <Wallet className="h-3 w-3" />
            Balance: {clientBalance} Missions
          </div>

          <div className="overflow-hidden rounded-2xl border" style={{ borderColor: 'rgba(197, 168, 128, 0.1)' }}>
            <table className="w-full text-left text-sm">
              <thead>
                <tr style={{ backgroundColor: 'rgba(19, 25, 21, 0.5)' }}>
                  <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>Date</th>
                  <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>Type</th>
                  <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>Amount</th>
                  <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>Details</th>
                </tr>
              </thead>
              <tbody>
                {walletTransactions.map((tx) => (
                  <tr
                    key={tx.id}
                    className="border-t transition-colors hover:bg-white/[0.02]"
                    style={{ borderColor: 'rgba(197, 168, 128, 0.06)' }}
                  >
                    <td className="px-4 py-3.5 text-xs" style={{ color: 'rgba(244, 241, 234, 0.5)' }}>
                      {tx.date}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em]"
                        style={{
                          color: tx.type === 'credit'
                            ? 'rgba(80, 200, 120, 0.9)'
                            : '#c5a880',
                        }}
                      >
                        {tx.type === 'credit' ? (
                          <><Plus className="h-3 w-3" /> Deposit</>
                        ) : (
                          <><Minus className="h-3 w-3" /> Spend</>
                        )}
                      </span>
                    </td>
                    <td
                      className="px-4 py-3.5 font-serif text-base font-semibold"
                      style={{
                        color: tx.type === 'credit'
                          ? 'rgba(80, 200, 120, 0.9)'
                          : '#c5a880',
                      }}
                    >
                      {tx.type === 'credit' ? '+' : '-'}{tx.amount}
                    </td>
                    <td className="px-4 py-3.5 text-xs" style={{ color: 'rgba(244, 241, 234, 0.55)' }}>
                      {tx.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

/* ─── TrainerDashboard Component ─── */
interface TrainerDashboardProps {
  mockClasses: MockClass[]
  setMockClasses: React.Dispatch<React.SetStateAction<MockClass[]>>
  mockUsers: MockUser[]
  setMockUsers: React.Dispatch<React.SetStateAction<MockUser[]>>
  mockBookings: MockBooking[]
  setMockBookings: React.Dispatch<React.SetStateAction<MockBooking[]>>
  walletTransactions: Transaction[]
  setWalletTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>
  trainerTab: TrainerTabId
  setTrainerTab: (t: TrainerTabId) => void
  showToast: (msg: string) => void
}

function TrainerDashboard({
  mockClasses, setMockClasses, mockUsers, setMockUsers,
  mockBookings, setMockBookings, walletTransactions, setWalletTransactions,
  trainerTab, setTrainerTab, showToast,
}: TrainerDashboardProps) {
  const TRAINER_ID = 't-levi'
  const myClasses = mockClasses.filter((c) => c.trainerId === TRAINER_ID)

  /* ── Today's Ops state ── */
  const [expandedClass, setExpandedClass] = useState<string | null>(null)
  const [attendance, setAttendance] = useState<Record<string, 'attended' | 'missed'>>({})
  const [completedClasses, setCompletedClasses] = useState<string[]>([])

  const todayClasses = myClasses.filter((c) => c.time.startsWith('Today'))

  function handleAttendanceToggle(classId: string, userId: string, value: 'attended' | 'missed') {
    setAttendance((prev) => ({ ...prev, [`${classId}-${userId}`]: value }))
  }

  function handleConfirmClass(classId: string) {
    setCompletedClasses((prev) => [...prev, classId])
    setMockBookings((prev) =>
      prev.map((b) => {
        if (b.classId !== classId) return b
        const status = attendance[`${classId}-${b.userId}`] || 'missed'
        return { ...b, status }
      }),
    )
    setMockClasses((prev) =>
      prev.map((c) => (c.id === classId ? { ...c, status: 'completed' as ClassStatus } : c)),
    )
    showToast('Class completion confirmed. Logs updated.')
  }

  /* ── Schedule state ── */
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newClassTitle, setNewClassTitle] = useState('Wall Rose Core Stability')
  const [newClassTime, setNewClassTime] = useState('')
  const [newClassCapacity, setNewClassCapacity] = useState(6)

  function handleCreateClass() {
    if (!newClassTime.trim()) return
    const id = `c${Date.now()}`
    setMockClasses((prev) => [
      ...prev,
      {
        id,
        title: newClassTitle,
        trainerId: TRAINER_ID,
        trainer: 'Captain Levi',
        time: newClassTime,
        capacity: newClassCapacity,
        bookedCount: 0,
        status: 'scheduled',
      },
    ])
    setShowCreateForm(false)
    setNewClassTime('')
    setNewClassCapacity(6)
    showToast(`New mission scheduled: ${newClassTitle}`)
  }

  function handleCancelClass(classId: string) {
    const cls = mockClasses.find((c) => c.id === classId)
    if (!cls) return

    setMockClasses((prev) =>
      prev.map((c) => (c.id === classId ? { ...c, status: 'cancelled' as ClassStatus } : c)),
    )

    const affected = mockBookings.filter((b) => b.classId === classId && b.status === 'booked')
    affected.forEach((b) => {
      setMockUsers((prev) =>
        prev.map((u) => (u.id === b.userId ? { ...u, balance: u.balance + 1 } : u)),
      )
    })
    setMockBookings((prev) =>
      prev.map((b) => (b.classId === classId && b.status === 'booked' ? { ...b, status: 'cancelled' } : b)),
    )
    affected.forEach((b) => {
      const user = mockUsers.find((u) => u.id === b.userId)
      setWalletTransactions((prev) => [
        ...prev,
        {
          id: `t${Date.now()}-${b.userId}`,
          date: new Date().toLocaleDateString('ru-RU'),
          type: 'credit',
          amount: 1,
          description: `${cls.title} cancelled by Instructor`,
        },
      ])
    })
    showToast(`Mission "${cls.title}" cancelled. ${affected.length} recruit(s) refunded.`)
  }

  /* ── Profile state ── */
  const leviProfile = mockUsers.find((u) => u.id === TRAINER_ID)!
  const [profileName, setProfileName] = useState(leviProfile.name)
  const [profileSpecialty, setProfileSpecialty] = useState(leviProfile.specialty || '')
  const [profileBio, setProfileBio] = useState(leviProfile.bio || '')

  function handleSaveProfile() {
    setMockUsers((prev) =>
      prev.map((u) =>
        u.id === TRAINER_ID
          ? { ...u, name: profileName, specialty: profileSpecialty, bio: profileBio }
          : u,
      ),
    )
    showToast('Instructor profile updated.')
  }

  return (
    <div className="mx-auto max-w-5xl">
      {/* ── Tab Navigation ── */}
      <div
        className="mb-8 flex gap-1 rounded-xl border p-1"
        style={{
          borderColor: 'rgba(197, 168, 128, 0.1)',
          backgroundColor: 'rgba(19, 25, 21, 0.3)',
        }}
      >
        {([
          { id: 'ops' as TrainerTabId, label: "Today's Ops", icon: Calendar },
          { id: 'schedule' as TrainerTabId, label: 'Squad Schedule', icon: Activity },
          { id: 'profile' as TrainerTabId, label: 'Instructor Profile', icon: UserIcon },
        ]).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setTrainerTab(tab.id)}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 sm:text-[11px]"
            style={{
              backgroundColor: trainerTab === tab.id ? 'rgba(197, 168, 128, 0.1)' : 'transparent',
              color: trainerTab === tab.id ? '#c5a880' : 'rgba(244, 241, 234, 0.4)',
            }}
          >
            <tab.icon className="h-3.5 w-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Tab: Today's Ops ── */}
      {trainerTab === 'ops' && (
        <div>
          <div className="mb-6 flex items-center gap-3">
            <Calendar className="h-5 w-5" style={{ color: '#c5a880' }} />
            <h2 className="font-serif text-2xl font-semibold uppercase tracking-tight" style={{ color: '#f4f1ea' }}>
              Today's Operations
            </h2>
          </div>

          {todayClasses.length === 0 ? (
            <div
              className="rounded-2xl border p-10 text-center"
              style={{
                borderColor: 'rgba(197, 168, 128, 0.08)',
                backgroundColor: 'rgba(19, 25, 21, 0.3)',
              }}
            >
              <p className="font-serif text-lg" style={{ color: 'rgba(244, 241, 234, 0.3)' }}>
                No missions assigned for today.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {todayClasses.map((cls) => {
                const isCompleted = completedClasses.includes(cls.id)
                const isExpanded = expandedClass === cls.id
                const bookedUsers = mockBookings.filter(
                  (b) => b.classId === cls.id && b.status === 'booked',
                )

                return (
                  <div
                    key={cls.id}
                    className="rounded-2xl border overflow-hidden transition-all duration-300"
                    style={{
                      borderColor: 'rgba(197, 168, 128, 0.12)',
                      backgroundColor: 'rgba(19, 25, 21, 0.4)',
                    }}
                  >
                    {/* Class header */}
                    <button
                      type="button"
                      onClick={() => setExpandedClass(isExpanded ? null : cls.id)}
                      className="flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-white/[0.02]"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-xl"
                          style={{ backgroundColor: 'rgba(197, 168, 128, 0.08)' }}
                        >
                          <Shield className="h-5 w-5" style={{ color: '#c5a880' }} />
                        </div>
                        <div>
                          <h3 className="font-serif text-lg font-semibold" style={{ color: '#f4f1ea' }}>
                            {cls.title}
                          </h3>
                          <p className="mt-0.5 text-xs" style={{ color: 'rgba(244, 241, 234, 0.5)' }}>
                            {cls.time} · {bookedUsers.length} / {cls.capacity} recruits
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {isCompleted && (
                          <span
                            className="rounded-full border px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em]"
                            style={{
                              borderColor: 'rgba(80, 200, 120, 0.3)',
                              color: 'rgba(80, 200, 120, 0.9)',
                            }}
                          >
                            Completed
                          </span>
                        )}
                        <ChevronDown
                          className="h-4 w-4 transition-transform duration-300"
                          style={{ color: 'rgba(244, 241, 234, 0.3)', transform: isExpanded ? 'rotate(180deg)' : undefined }}
                        />
                      </div>
                    </button>

                    {/* Attendance sheet */}
                    {isExpanded && (
                      <div
                        className="border-t px-5 py-5"
                        style={{ borderColor: 'rgba(197, 168, 128, 0.08)' }}
                      >
                        {bookedUsers.length === 0 ? (
                          <p className="text-sm" style={{ color: 'rgba(244, 241, 234, 0.3)' }}>
                            No recruits assigned to this mission.
                          </p>
                        ) : (
                          <div className="space-y-3">
                            {bookedUsers.map((b) => {
                              const user = mockUsers.find((u) => u.id === b.userId)
                              const attKey = `${cls.id}-${b.userId}`
                              const attValue = attendance[attKey]

                              return (
                                <div
                                  key={b.id}
                                  className="flex items-center justify-between rounded-xl border px-4 py-3"
                                  style={{
                                    borderColor: 'rgba(197, 168, 128, 0.08)',
                                    backgroundColor: 'rgba(0, 0, 0, 0.15)',
                                  }}
                                >
                                  <div className="flex items-center gap-3">
                                    <div
                                      className="flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-bold uppercase"
                                      style={{
                                        backgroundColor: 'rgba(197, 168, 128, 0.1)',
                                        color: '#c5a880',
                                      }}
                                    >
                                      {user?.initials || '??'}
                                    </div>
                                    <span className="text-sm font-medium" style={{ color: '#f4f1ea' }}>
                                      {user?.name || 'Unknown'}
                                    </span>
                                  </div>

                                  {!isCompleted ? (
                                    <div className="flex gap-2">
                                      <button
                                        type="button"
                                        onClick={() => handleAttendanceToggle(cls.id, b.userId, 'attended')}
                                        className="rounded-lg border px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] transition-all duration-200"
                                        style={{
                                          borderColor: attValue === 'attended'
                                            ? 'rgba(80, 200, 120, 0.5)'
                                            : 'rgba(197, 168, 128, 0.15)',
                                          backgroundColor: attValue === 'attended'
                                            ? 'rgba(80, 200, 120, 0.1)'
                                            : 'transparent',
                                          color: attValue === 'attended'
                                            ? 'rgba(80, 200, 120, 0.9)'
                                            : 'rgba(244, 241, 234, 0.4)',
                                        }}
                                      >
                                        Present
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleAttendanceToggle(cls.id, b.userId, 'missed')}
                                        className="rounded-lg border px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] transition-all duration-200"
                                        style={{
                                          borderColor: attValue === 'missed'
                                            ? 'rgba(220, 80, 80, 0.4)'
                                            : 'rgba(197, 168, 128, 0.15)',
                                          backgroundColor: attValue === 'missed'
                                            ? 'rgba(220, 80, 80, 0.1)'
                                            : 'transparent',
                                          color: attValue === 'missed'
                                            ? 'rgba(220, 80, 80, 0.9)'
                                            : 'rgba(244, 241, 234, 0.4)',
                                        }}
                                      >
                                        No-Show
                                      </button>
                                    </div>
                                  ) : (
                                    <span
                                      className="text-[10px] font-semibold uppercase tracking-[0.14em]"
                                      style={{ color: 'rgba(244, 241, 234, 0.3)' }}
                                    >
                                      {b.status === 'attended' ? 'Present' : b.status === 'missed' ? 'AWOL' : 'N/A'}
                                    </span>
                                  )}
                                </div>
                              )
                            })}

                            {!isCompleted && (
                              <button
                                type="button"
                                onClick={() => handleConfirmClass(cls.id)}
                                className="mt-3 w-full rounded-xl py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-200 hover:brightness-110"
                                style={{ backgroundColor: '#c5a880', color: '#0d110e' }}
                              >
                                Confirm Class Completion
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* ── Tab: Squad Schedule ── */}
      {trainerTab === 'schedule' && (
        <div>
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Activity className="h-5 w-5" style={{ color: '#c5a880' }} />
              <h2 className="font-serif text-2xl font-semibold uppercase tracking-tight" style={{ color: '#f4f1ea' }}>
                Squad Schedule
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowCreateForm(true)}
              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-all duration-200 hover:brightness-110"
              style={{ backgroundColor: '#c5a880', color: '#0d110e' }}
            >
              <Plus className="h-3.5 w-3.5" />
              Schedule New Mission
            </button>
          </div>

          {/* Create class form */}
          {showCreateForm && (
            <div
              className="mb-6 rounded-2xl border p-5"
              style={{
                borderColor: 'rgba(197, 168, 128, 0.15)',
                backgroundColor: 'rgba(19, 25, 21, 0.5)',
              }}
            >
              <h3 className="font-serif text-lg font-semibold" style={{ color: '#f4f1ea' }}>
                New Mission Details
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>
                    Class Type
                  </label>
                  <select
                    value={newClassTitle}
                    onChange={(e) => setNewClassTitle(e.target.value)}
                    className="w-full rounded-xl border px-3 py-2.5 text-sm focus:outline-none"
                    style={{
                      borderColor: 'rgba(197, 168, 128, 0.2)',
                      backgroundColor: 'rgba(0, 0, 0, 0.2)',
                      color: '#f4f1ea',
                    }}
                  >
                    <option style={{ backgroundColor: '#131915', color: '#f4f1ea' }}>Wall Rose Core Stability</option>
                    <option style={{ backgroundColor: '#131915', color: '#f4f1ea' }}>Vertical Maneuvering Mobility</option>
                    <option style={{ backgroundColor: '#131915', color: '#f4f1ea' }}>Regiment Stamina Matwork</option>
                    <option style={{ backgroundColor: '#131915', color: '#f4f1ea' }}>Titan Strength Flow</option>
                    <option style={{ backgroundColor: '#131915', color: '#f4f1ea' }}>ODM Core Conditioning</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>
                    Date & Time
                  </label>
                  <input
                    type="text"
                    value={newClassTime}
                    onChange={(e) => setNewClassTime(e.target.value)}
                    placeholder="e.g. Mon, 10:00"
                    className="w-full rounded-xl border px-3 py-2.5 text-sm placeholder:text-[rgba(244,241,234,0.25)] focus:outline-none"
                    style={{
                      borderColor: 'rgba(197, 168, 128, 0.2)',
                      backgroundColor: 'rgba(0, 0, 0, 0.2)',
                      color: '#f4f1ea',
                    }}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>
                    Max Capacity
                  </label>
                  <input
                    type="number"
                    value={newClassCapacity}
                    onChange={(e) => setNewClassCapacity(Number(e.target.value))}
                    min={1}
                    max={20}
                    className="w-full rounded-xl border px-3 py-2.5 text-sm focus:outline-none"
                    style={{
                      borderColor: 'rgba(197, 168, 128, 0.2)',
                      backgroundColor: 'rgba(0, 0, 0, 0.2)',
                      color: '#f4f1ea',
                    }}
                  />
                </div>
              </div>
              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="rounded-xl border px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-all duration-200"
                  style={{
                    borderColor: 'rgba(197, 168, 128, 0.2)',
                    color: 'rgba(244, 241, 234, 0.5)',
                  }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCreateClass}
                  className="rounded-xl px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-all duration-200 hover:brightness-110"
                  style={{ backgroundColor: '#c5a880', color: '#0d110e' }}
                >
                  Deploy Mission
                </button>
              </div>
            </div>
          )}

          {/* Schedule List */}
          <div className="space-y-3">
            {myClasses.filter((c) => c.status === 'scheduled').length === 0 ? (
              <div
                className="rounded-2xl border p-10 text-center"
                style={{
                  borderColor: 'rgba(197, 168, 128, 0.08)',
                  backgroundColor: 'rgba(19, 25, 21, 0.3)',
                }}
              >
                <p className="font-serif text-lg" style={{ color: 'rgba(244, 241, 234, 0.3)' }}>
                  No upcoming missions scheduled.
                </p>
              </div>
            ) : (
              myClasses
                .filter((c) => c.status === 'scheduled')
                .map((cls) => {
                  const bookedCount = mockBookings.filter((b) => b.classId === cls.id && b.status === 'booked').length
                  return (
                    <div
                      key={cls.id}
                      className="flex items-center justify-between rounded-2xl border p-5"
                      style={{
                        borderColor: 'rgba(197, 168, 128, 0.1)',
                        backgroundColor: 'rgba(19, 25, 21, 0.4)',
                      }}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-xl"
                          style={{ backgroundColor: 'rgba(197, 168, 128, 0.08)' }}
                        >
                          <Calendar className="h-5 w-5" style={{ color: '#c5a880' }} />
                        </div>
                        <div>
                          <h3 className="font-serif text-base font-semibold" style={{ color: '#f4f1ea' }}>
                            {cls.title}
                          </h3>
                          <p className="mt-0.5 text-xs" style={{ color: 'rgba(244, 241, 234, 0.5)' }}>
                            {cls.time} · {bookedCount} / {cls.capacity} booked
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCancelClass(cls.id)}
                        className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 hover:-translate-y-0.5"
                        style={{
                          borderColor: 'rgba(220, 80, 80, 0.3)',
                          color: 'rgba(220, 80, 80, 0.8)',
                        }}
                      >
                        <XCircle className="h-3 w-3" />
                        Cancel Mission
                      </button>
                    </div>
                  )
                })
            )}
          </div>
        </div>
      )}

      {/* ── Tab: Instructor Profile ── */}
      {trainerTab === 'profile' && (
        <div className="mx-auto max-w-2xl">
          <div className="mb-6 flex items-center gap-3">
            <UserIcon className="h-5 w-5" style={{ color: '#c5a880' }} />
            <h2 className="font-serif text-2xl font-semibold uppercase tracking-tight" style={{ color: '#f4f1ea' }}>
              Instructor Profile
            </h2>
          </div>

          <div
            className="rounded-2xl border p-6 sm:p-8"
            style={{
              borderColor: 'rgba(197, 168, 128, 0.12)',
              backgroundColor: 'rgba(19, 25, 21, 0.4)',
            }}
          >
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <div
                className="flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold uppercase tracking-wide"
                style={{
                  backgroundColor: 'rgba(197, 168, 128, 0.12)',
                  color: '#c5a880',
                }}
              >
                {leviProfile.initials}
              </div>
              <div className="text-center sm:text-left">
                <h3 className="font-serif text-xl font-semibold" style={{ color: '#f4f1ea' }}>
                  {profileName}
                </h3>
                <p className="text-xs" style={{ color: 'rgba(244, 241, 234, 0.5)' }}>
                  {profileSpecialty || 'Instructor'}
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-5">
              <div>
                <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none"
                  style={{
                    borderColor: 'rgba(197, 168, 128, 0.2)',
                    backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    color: '#f4f1ea',
                  }}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>
                  Specialty / Rank
                </label>
                <input
                  type="text"
                  value={profileSpecialty}
                  onChange={(e) => setProfileSpecialty(e.target.value)}
                  className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none"
                  style={{
                    borderColor: 'rgba(197, 168, 128, 0.2)',
                    backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    color: '#f4f1ea',
                  }}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>
                  Bio / Description
                </label>
                <textarea
                  rows={4}
                  value={profileBio}
                  onChange={(e) => setProfileBio(e.target.value)}
                  className="w-full resize-none rounded-xl border px-4 py-3 text-sm leading-relaxed focus:outline-none"
                  style={{
                    borderColor: 'rgba(197, 168, 128, 0.2)',
                    backgroundColor: 'rgba(0, 0, 0, 0.2)',
                    color: '#f4f1ea',
                  }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleSaveProfile}
              className="mt-6 w-full rounded-xl py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-200 hover:brightness-110"
              style={{ backgroundColor: '#c5a880', color: '#0d110e' }}
            >
              Save Changes
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/* ─── AdminDashboard Component ─── */
interface AdminDashboardProps {
  mockClasses: MockClass[]
  setMockClasses: React.Dispatch<React.SetStateAction<MockClass[]>>
  mockUsers: MockUser[]
  setMockUsers: React.Dispatch<React.SetStateAction<MockUser[]>>
  mockLeads: MockLead[]
  setMockLeads: React.Dispatch<React.SetStateAction<MockLead[]>>
  mockBookings: MockBooking[]
  walletTransactions: Transaction[]
  setWalletTransactions: React.Dispatch<React.SetStateAction<Transaction[]>>
  adminTab: AdminTabId
  setAdminTab: (t: AdminTabId) => void
  showToast: (msg: string) => void
}

function AdminDashboard({
  mockClasses, setMockClasses, mockUsers, setMockUsers,
  mockLeads, setMockLeads, mockBookings,
  walletTransactions, setWalletTransactions,
  adminTab, setAdminTab, showToast,
}: AdminDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [showAddClient, setShowAddClient] = useState(false)
  const [newName, setNewName] = useState('')
  const [newPhone, setNewPhone] = useState('')
  const [newBalance, setNewBalance] = useState(3)

  const filteredUsers = mockUsers.filter((u) =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  function handleAddClient() {
    if (!newName.trim()) return
    const id = `u-${Date.now()}`
    setMockUsers((prev) => [
      ...prev,
      { id, name: newName.trim(), initials: newName.trim().split(' ').map((s) => s[0]).join('').toUpperCase().slice(0, 2), role: 'client', balance: newBalance, rank: 'Recruit' },
    ])
    setShowAddClient(false)
    setNewName('')
    setNewPhone('')
    setNewBalance(3)
    showToast(`Recruit ${newName.trim()} added to the regiment.`)
  }

  function handleAdjustBalance(userId: string, delta: number) {
    const user = mockUsers.find((u) => u.id === userId)
    if (!user) return
    setMockUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, balance: Math.max(0, u.balance + delta) } : u)),
    )
    setWalletTransactions((prev) => [
      ...prev,
      {
        id: `t${Date.now()}`,
        date: new Date().toLocaleDateString('ru-RU'),
        type: delta > 0 ? 'credit' : 'debit',
        amount: Math.abs(delta),
        description: `Manual Adjustment by Admin — ${user.name}`,
      },
    ])
    showToast(`${delta > 0 ? '+' : ''}${delta} mission${Math.abs(delta) > 1 ? 's' : ''} adjusted for ${user.name}.`)
  }

  function handleChangeRole(userId: string, newRole: 'client' | 'trainer' | 'admin') {
    setMockUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u)),
    )
    const user = mockUsers.find((u) => u.id === userId)
    showToast(`${user?.name} role changed to ${newRole}.`)
  }

  function handleCancelClass(classId: string) {
    const cls = mockClasses.find((c) => c.id === classId)
    if (!cls) return
    setMockClasses((prev) =>
      prev.map((c) => (c.id === classId ? { ...c, status: 'cancelled' as ClassStatus } : c)),
    )
    const affected = mockBookings.filter((b) => b.classId === classId && b.status === 'booked')
    affected.forEach((b) => {
      setMockUsers((prev) =>
        prev.map((u) => (u.id === b.userId ? { ...u, balance: u.balance + 1 } : u)),
      )
    })
    setWalletTransactions((prev) => [
      ...prev,
      ...affected.map((b) => ({
        id: `t${Date.now()}-${b.id}`,
        date: new Date().toLocaleDateString('ru-RU'),
        type: 'credit' as const,
        amount: 1,
        description: `${cls.title} cancelled by Admin`,
      })),
    ])
    showToast(`"${cls.title}" cancelled. ${affected.length} recruit(s) refunded.`)
  }

  function handleProcessLead(leadId: string) {
    setMockLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status: 'in_progress' as const } : l)),
    )
    showToast('Lead marked as In Progress.')
  }

  function handleEnrollLead(leadId: string) {
    const lead = mockLeads.find((l) => l.id === leadId)
    if (!lead) return
    const id = `u-${Date.now()}`
    setMockUsers((prev) => [
      ...prev,
      { id, name: lead.name, initials: lead.name.split(' ').map((s) => s[0]).join('').toUpperCase().slice(0, 2), role: 'client', balance: 1, rank: 'Recruit' },
    ])
    setMockLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status: 'enrolled' as const } : l)),
    )
    showToast(`${lead.name} enrolled as a recruit with 1 trial mission.`)
  }

  function handleDeleteLead(leadId: string) {
    setMockLeads((prev) => prev.filter((l) => l.id !== leadId))
    showToast('Lead removed.')
  }

  const clientCount = mockUsers.filter((u) => u.role === 'client').length
  const activeClasses = mockClasses.filter((c) => c.status === 'scheduled').length
  const pendingLeads = mockLeads.filter((l) => l.status === 'new').length

  return (
    <div className="mx-auto max-w-5xl">
      <div
        className="mb-8 flex gap-1 rounded-xl border p-1"
        style={{
          borderColor: 'rgba(197, 168, 128, 0.1)',
          backgroundColor: 'rgba(19, 25, 21, 0.3)',
        }}
      >
        {([
          { id: 'monitoring' as AdminTabId, label: 'Global Monitoring', icon: Shield },
          { id: 'directory' as AdminTabId, label: 'Client Directory', icon: UserIcon },
          { id: 'leads' as AdminTabId, label: 'Leads / Recruits', icon: Phone },
        ]).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setAdminTab(tab.id)}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 sm:text-[11px]"
            style={{
              backgroundColor: adminTab === tab.id ? 'rgba(197, 168, 128, 0.1)' : 'transparent',
              color: adminTab === tab.id ? '#c5a880' : 'rgba(244, 241, 234, 0.4)',
            }}
          >
            <tab.icon className="h-3.5 w-3.5" />
            {tab.label}
          </button>
        ))}
      </div>

      {adminTab === 'monitoring' && (
        <div>
          <h2 className="mb-6 font-serif text-2xl font-semibold uppercase tracking-tight" style={{ color: '#f4f1ea' }}>
            Regiment Overview
          </h2>
          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Total Recruits', value: clientCount, icon: UserIcon },
              { label: 'Active Missions', value: activeClasses, icon: Calendar },
              { label: 'Pending Leads', value: pendingLeads, icon: Phone },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border p-5"
                style={{
                  borderColor: 'rgba(197, 168, 128, 0.12)',
                  backgroundColor: 'rgba(19, 25, 21, 0.4)',
                }}
              >
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>
                    {stat.label}
                  </p>
                  <stat.icon className="h-4 w-4" style={{ color: 'rgba(197, 168, 128, 0.4)' }} />
                </div>
                <p className="mt-2 font-serif text-3xl font-semibold" style={{ color: '#c5a880' }}>
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold uppercase tracking-tight" style={{ color: '#f4f1ea' }}>
            <Calendar className="h-4 w-4" style={{ color: '#c5a880' }} />
            Master Schedule
          </h3>

          <div className="space-y-3">
            {mockClasses.filter((c) => c.status === 'scheduled').length === 0 ? (
              <div className="rounded-2xl border p-8 text-center" style={{ borderColor: 'rgba(197, 168, 128, 0.08)', backgroundColor: 'rgba(19, 25, 21, 0.3)' }}>
                <p className="font-serif text-lg" style={{ color: 'rgba(244, 241, 234, 0.3)' }}>No scheduled classes.</p>
              </div>
            ) : (
              mockClasses.filter((c) => c.status === 'scheduled').map((cls) => {
                const booked = mockBookings.filter((b) => b.classId === cls.id && b.status === 'booked').length
                return (
                  <div key={cls.id} className="flex items-center justify-between rounded-2xl border p-5" style={{ borderColor: 'rgba(197, 168, 128, 0.1)', backgroundColor: 'rgba(19, 25, 21, 0.4)' }}>
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: 'rgba(197, 168, 128, 0.08)' }}>
                        <Activity className="h-5 w-5" style={{ color: '#c5a880' }} />
                      </div>
                      <div>
                        <h4 className="font-serif text-base font-semibold" style={{ color: '#f4f1ea' }}>{cls.title}</h4>
                        <p className="mt-0.5 text-xs" style={{ color: 'rgba(244, 241, 234, 0.5)' }}>{cls.trainer} · {cls.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="rounded-full border px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em]" style={{ borderColor: 'rgba(197, 168, 128, 0.2)', color: 'rgba(244, 241, 234, 0.5)' }}>
                        {booked}/{cls.capacity} booked
                      </span>
                      <button type="button" onClick={() => handleCancelClass(cls.id)} className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 hover:-translate-y-0.5" style={{ borderColor: 'rgba(220, 80, 80, 0.25)', color: 'rgba(220, 80, 80, 0.7)' }}>
                        <XCircle className="h-3 w-3" />
                        Cancel
                      </button>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
      )}

      {adminTab === 'directory' && (
        <div>
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-serif text-2xl font-semibold uppercase tracking-tight" style={{ color: '#f4f1ea' }}>Client Directory</h2>
            <button type="button" onClick={() => setShowAddClient(true)} className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-all duration-200 hover:brightness-110" style={{ backgroundColor: '#c5a880', color: '#0d110e' }}>
              <Plus className="h-3.5 w-3.5" />
              Add New Client
            </button>
          </div>

          <div className="mb-6 rounded-xl border px-4 py-2.5" style={{ borderColor: 'rgba(197, 168, 128, 0.15)', backgroundColor: 'rgba(19, 25, 21, 0.3)' }}>
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search by name..." className="w-full bg-transparent text-sm placeholder:text-[rgba(244,241,234,0.25)] focus:outline-none" style={{ color: '#f4f1ea' }} />
          </div>

          {showAddClient && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4" onClick={() => setShowAddClient(false)}>
              <div className="w-full max-w-sm rounded-2xl border p-6 sm:p-8" style={{ backgroundColor: '#131915', borderColor: 'rgba(197, 168, 128, 0.2)' }} onClick={(e) => e.stopPropagation()}>
                <h3 className="font-serif text-xl font-semibold uppercase tracking-tight" style={{ color: '#f4f1ea' }}>New Recruit</h3>
                <div className="mt-5 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>Full Name</label>
                    <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none" style={{ borderColor: 'rgba(197, 168, 128, 0.2)', backgroundColor: 'rgba(0, 0, 0, 0.2)', color: '#f4f1ea' }} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>Phone</label>
                    <input type="text" value={newPhone} onChange={(e) => setNewPhone(e.target.value)} className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none" style={{ borderColor: 'rgba(197, 168, 128, 0.2)', backgroundColor: 'rgba(0, 0, 0, 0.2)', color: '#f4f1ea' }} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>Initial Missions</label>
                    <input type="number" value={newBalance} onChange={(e) => setNewBalance(Number(e.target.value))} min={0} className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none" style={{ borderColor: 'rgba(197, 168, 128, 0.2)', backgroundColor: 'rgba(0, 0, 0, 0.2)', color: '#f4f1ea' }} />
                  </div>
                </div>
                <div className="mt-6 flex gap-3">
                  <button type="button" onClick={() => setShowAddClient(false)} className="flex-1 rounded-xl border px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-200" style={{ borderColor: 'rgba(197, 168, 128, 0.2)', color: 'rgba(244, 241, 234, 0.6)' }}>Cancel</button>
                  <button type="button" onClick={handleAddClient} className="flex-1 rounded-xl px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-200 hover:brightness-110" style={{ backgroundColor: '#c5a880', color: '#0d110e' }}>Enroll</button>
                </div>
              </div>
            </div>
          )}

          <div className="overflow-hidden rounded-2xl border" style={{ borderColor: 'rgba(197, 168, 128, 0.1)' }}>
            <table className="w-full text-left text-sm">
              <thead>
                <tr style={{ backgroundColor: 'rgba(19, 25, 21, 0.5)' }}>
                  <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>Client</th>
                  <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>Role</th>
                  <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>Balance</th>
                  <th className="px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'rgba(244, 241, 234, 0.4)' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr><td colSpan={4} className="px-4 py-8 text-center text-sm" style={{ color: 'rgba(244, 241, 234, 0.3)' }}>No clients found.</td></tr>
                ) : (
                  filteredUsers.map((u) => (
                    <tr key={u.id} className="border-t transition-colors hover:bg-white/[0.02]" style={{ borderColor: 'rgba(197, 168, 128, 0.06)' }}>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-bold uppercase tracking-wide" style={{ backgroundColor: 'rgba(197, 168, 128, 0.1)', color: '#c5a880' }}>{u.initials}</div>
                          <span className="text-sm font-medium" style={{ color: '#f4f1ea' }}>{u.name}</span>
                          {u.role === 'trainer' && <span className="text-[9px] uppercase tracking-[0.12em]" style={{ color: '#c5a880' }}>Instructor</span>}
                          {u.role === 'admin' && <span className="text-[9px] uppercase tracking-[0.12em]" style={{ color: 'rgba(220, 80, 80, 0.8)' }}>Command</span>}
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <select value={u.role} onChange={(e) => handleChangeRole(u.id, e.target.value as 'client' | 'trainer' | 'admin')} className="rounded-lg border px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] focus:outline-none" style={{ borderColor: 'rgba(197, 168, 128, 0.2)', backgroundColor: 'rgba(0, 0, 0, 0.2)', color: '#f4f1ea' }}>
                          <option value="client" style={{ backgroundColor: '#131915', color: '#f4f1ea' }}>Client</option>
                          <option value="trainer" style={{ backgroundColor: '#131915', color: '#f4f1ea' }}>Trainer</option>
                          <option value="admin" style={{ backgroundColor: '#131915', color: '#f4f1ea' }}>Admin</option>
                        </select>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <button type="button" onClick={() => handleAdjustBalance(u.id, -1)} disabled={u.balance <= 0} className="flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-30" style={{ borderColor: 'rgba(220, 80, 80, 0.3)', color: 'rgba(220, 80, 80, 0.8)' }}><Minus className="h-3 w-3" /></button>
                          <span className="font-serif w-8 text-center text-base font-semibold" style={{ color: '#c5a880' }}>{u.balance}</span>
                          <button type="button" onClick={() => handleAdjustBalance(u.id, 1)} className="flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-200 hover:-translate-y-0.5" style={{ borderColor: 'rgba(80, 200, 120, 0.3)', color: 'rgba(80, 200, 120, 0.8)' }}><Plus className="h-3 w-3" /></button>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <button type="button" onClick={() => handleAdjustBalance(u.id, 5)} className="rounded-lg border px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.14em] transition-all duration-200" style={{ borderColor: 'rgba(197, 168, 128, 0.15)', color: 'rgba(244, 241, 234, 0.4)' }}>+5 Bonus</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {adminTab === 'leads' && (
        <div>
          <h2 className="mb-6 font-serif text-2xl font-semibold uppercase tracking-tight" style={{ color: '#f4f1ea' }}>Incoming Recruits</h2>
          <div className="space-y-3">
            {mockLeads.length === 0 ? (
              <div className="rounded-2xl border p-8 text-center" style={{ borderColor: 'rgba(197, 168, 128, 0.08)', backgroundColor: 'rgba(19, 25, 21, 0.3)' }}>
                <p className="font-serif text-lg" style={{ color: 'rgba(244, 241, 234, 0.3)' }}>No incoming leads.</p>
              </div>
            ) : (
              mockLeads.map((lead) => (
                <div key={lead.id} className="flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: 'rgba(197, 168, 128, 0.1)', backgroundColor: 'rgba(19, 25, 21, 0.4)' }}>
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: 'rgba(197, 168, 128, 0.08)' }}>
                      <Phone className="h-5 w-5" style={{ color: '#c5a880' }} />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-semibold" style={{ color: '#f4f1ea' }}>{lead.name}</h4>
                      <p className="mt-0.5 text-xs" style={{ color: 'rgba(244, 241, 234, 0.5)' }}>{lead.phone} · {lead.createdAt}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="rounded-full border px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em]" style={{
                      borderColor: lead.status === 'new' ? 'rgba(197, 168, 128, 0.3)' : lead.status === 'in_progress' ? 'rgba(80, 200, 240, 0.3)' : 'rgba(80, 200, 120, 0.3)',
                      color: lead.status === 'new' ? '#c5a880' : lead.status === 'in_progress' ? 'rgba(80, 200, 240, 0.9)' : 'rgba(80, 200, 120, 0.9)',
                      backgroundColor: lead.status === 'new' ? 'rgba(197, 168, 128, 0.06)' : lead.status === 'in_progress' ? 'rgba(80, 200, 240, 0.06)' : 'rgba(80, 200, 120, 0.06)',
                    }}>
                      {lead.status === 'new' ? 'New' : lead.status === 'in_progress' ? 'In Progress' : 'Enrolled'}
                    </span>
                    {lead.status === 'new' && (
                      <>
                        <button type="button" onClick={() => handleProcessLead(lead.id)} className="rounded-lg border px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 hover:-translate-y-0.5" style={{ borderColor: 'rgba(80, 200, 240, 0.3)', color: 'rgba(80, 200, 240, 0.8)' }}>Process</button>
                        <button type="button" onClick={() => handleEnrollLead(lead.id)} className="rounded-lg border px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 hover:-translate-y-0.5" style={{ borderColor: 'rgba(80, 200, 120, 0.3)', color: 'rgba(80, 200, 120, 0.8)' }}>Enroll</button>
                      </>
                    )}
                    {lead.status === 'in_progress' && (
                      <button type="button" onClick={() => handleEnrollLead(lead.id)} className="rounded-lg border px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 hover:-translate-y-0.5" style={{ borderColor: 'rgba(80, 200, 120, 0.3)', color: 'rgba(80, 200, 120, 0.8)' }}>Enroll</button>
                    )}
                    <button type="button" onClick={() => handleDeleteLead(lead.id)} className="rounded-lg px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] transition-all duration-200" style={{ color: 'rgba(244, 241, 234, 0.3)' }}>Delete</button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
