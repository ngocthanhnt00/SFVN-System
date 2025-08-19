'use client'
import { useUserStore } from '@/stores/auth.store';


export default function About() {
    const user = useUserStore((state) => state.user)

    if (!user) return <p>Chưa đăng nhập</p>

    return (
        <div>
            <p>Xin chào, {user.name}</p>
            <p>Email: {user.email}</p>
        </div>
    )
}
