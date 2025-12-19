import type { Metadata } from 'next'
import { ReactNode } from 'react'
import './globals.css'

import { AuthProvider } from '@/context/AuthContext'

export const metadata: Metadata = {
    title: 'Project Launchpad',
    description: 'Vote for your favorite projects',
}

export default function RootLayout({
    children,
}: {
    children: ReactNode
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body>
                <AuthProvider>
                    {children}
                </AuthProvider>
            </body>
        </html>
    )
}
