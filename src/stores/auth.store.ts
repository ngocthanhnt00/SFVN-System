// stores/userStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware'
import { UserBasicType } from '@/types/shared/user-basic.type';


type UserState = {
    user: UserBasicType | null
    setUser: (user: UserBasicType | null) => void
    clearUser: () => void
}

export const useUserStore = create<UserState>()(
    persist(
        (set) => ({
            user: null,
            setUser: (user) => set({ user }),
            clearUser: () => set({ user: null }),
        }),
        {
            name: 'userData',
        }
    )
)
