import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  authService,
  type User,
  type LoginRequest,
  type RegisterRequest,
} from '@/src/domain/services/auth.service'

interface AuthState {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  hasHydrated: boolean

  login: (credentials: LoginRequest) => Promise<void>
  register: (data: RegisterRequest) => Promise<void>
  logout: () => Promise<void>
  refreshAccessToken: () => Promise<void>
  fetchMe: () => Promise<void>
  setUser: (user: User | null) => void
  setTokens: (accessToken: string, refreshToken: string) => void
  setLoading: (loading: boolean) => void
  setHasHydrated: (state: boolean) => void
  updateProfile?: (data: { name?: string; avatar_url?: string }) => Promise<void>
  changePassword?: (data: { old_password: string; new_password: string }) => Promise<void>
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      isLoading: false,
      hasHydrated: false,

      login: async (credentials) => {
        try {
          set({ isLoading: true })

          const loginResponse = await authService.login(credentials)

          set({
            accessToken: loginResponse.data.accessToken,
            refreshToken: loginResponse.data.refreshToken,
            isAuthenticated: true,
          })


          const profile = await authService.me()

          set({
            user: profile.data.user,
            isAuthenticated: true,
            isLoading: false,
          })

        } catch (error) {

          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,
            isLoading: false,
          })

          throw error
        }
      },

      register: async (data: RegisterRequest) => {
        try {
          set({ isLoading: true })

          const response = await authService.register(data)

          set({
            accessToken: response.data.accessToken,
            refreshToken: response.data.refreshToken,
            isAuthenticated: true,
          })

          const me = await authService.me()

          set({
            user: me.data.user,
            isAuthenticated: true,
            isLoading: false,
          })
        } catch (error) {
          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,
            isLoading: false,
          })
          throw error
        }
      },

      logout: async () => {
        const { refreshToken } = get()

        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
          isLoading: false,
        })

        if (refreshToken) {
          try {
            await authService.logout({ refresh_token: refreshToken })
          } catch (error) {
            console.error('Failed to revoke refresh token during logout:', error)
          }
        }

        if (typeof window !== 'undefined') {
          window.location.href = '/auth/login'
        }
      },

      refreshAccessToken: async () => {
        try {
          const { refreshToken } = get()

          if (!refreshToken) {
            throw new Error('No refresh token available')
          }

          const response = await authService.refreshToken({
            refresh_token: refreshToken,
          })

          set({
            accessToken: response.data.accessToken,
            refreshToken: response.data.refreshToken,
            isAuthenticated: true,
          })

          const me = await authService.me()

          set({
            user: me.data.user,
            isAuthenticated: true,
          })
        } catch (error) {
          await get().logout()
          throw error
        }
      },

      fetchMe: async () => {
        try {
          const { accessToken } = get()

          if (!accessToken) return

          const me = await authService.me()

          set({
            user: me.data.user,
            isAuthenticated: true,
          })
        } catch (error) {
          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,
          })
          throw error
        }
      },

      setUser: (user: User | null) => {
        set({ user, isAuthenticated: !!user })
      },

      setTokens: (accessToken: string, refreshToken: string) => {
        set({ accessToken, refreshToken, isAuthenticated: true })
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading })
      },

      setHasHydrated: (state: boolean) => {
        set({ hasHydrated: state })
      },
    }),
    {
      name: 'auth-storage',
      skipHydration: true,

      partialize: (state) => {
        // console.log('💾 Saving to storage:', {
        //   user: state.user,
        //   //permissions: state.permissions,
        //   accessToken: state.accessToken,
        //   refreshToken: state.refreshToken,
        //   isAuthenticated: state.isAuthenticated,
        // })

        return {
          user: state.user,
          //permissions: state.permissions,
          accessToken: state.accessToken,
          refreshToken: state.refreshToken,
          isAuthenticated: state.isAuthenticated,
        }
      },

      onRehydrateStorage: () => (state) => {
        // console.log('🔄 Hydrating auth-store from storage...')

        // if (state) {
        //   console.log('✅ Hydrated state:', {
        //     user: state.user,
        //     //permissions: state.permissions,
        //     accessToken: state.accessToken,
        //     refreshToken: state.refreshToken,
        //     isAuthenticated: state.isAuthenticated,
        //   })
        // } else {
        //   console.log('❌ No state found in storage')
        // }

        state?.setHasHydrated(true)
      },
    }
  )
)
