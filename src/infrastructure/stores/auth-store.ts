import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  authService,
  type User,
  type LoginRequest,
  type RegisterRequest,
  UserPermission,
} from '@/src/domain/services/auth.service'
import { permission } from 'process'
import { access } from 'fs'

interface AuthState {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  hasHydrated: boolean

  login: (credentials: LoginRequest) => Promise<void>
  register: (data: RegisterRequest) => Promise<void>
  logout: () => void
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
            isAuthenticated: true,
          })


          const profile = await authService.me()

          set({
            user: {
              id: profile.data.user.id,
              name: profile.data.user.name,
              email: profile.data.user.email,
              role: profile.data.user.role,
              permissions: profile.data.permissions ?? [],
            },
            isAuthenticated: true,
            isLoading: false,
          })

        } catch (error) {

          set({
            user: null,
            accessToken: null,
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
            //permissions: me.data.permissions,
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

      logout: () => {
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        })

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
            refreshToken: refreshToken,
          })

          set({
            accessToken: response.data.accessToken,
            refreshToken: response.data.refreshToken,
            isAuthenticated: true,
          })

          const me = await authService.me()

          set({
            user: me.data.user,
            //permissions: me.data.permissions,
            isAuthenticated: true,
          })
        } catch (error) {
          get().logout()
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
            //permissions: me.data.permissions,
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

      updateProfile: async (data: { name?: string; avatar_url?: string }) => {
        try {
          const response = await authService.updateProfile(data)
          set({ user: response })
        } catch (error) {
          throw error
        }
      },
      
      changePassword: async (data: { old_password: string; new_password: string }) => {
        try {
          await authService.changePassword(data)
        } catch (error) {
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