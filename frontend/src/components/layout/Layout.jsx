import { Outlet } from 'react-router-dom'
import { useState } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'

const Layout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <div className="min-h-screen bg-luxury-background">
            <div className="fixed inset-0 bg-gradient-to-br from-luxury-background via-luxury-background/95 to-luxury-background opacity-50 pointer-events-none" />

            <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />

            <div className="lg:pl-64 relative z-10">
                {/* Header */}
                <Header setSidebarOpen={setSidebarOpen} />

                <main className="py-8">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="animate-fade-in-up">
                            <Outlet />
                        </div>
                    </div>
                </main>
            </div>

            {/* Floating decorative elements */}
            <div className="fixed top-20 right-20 w-32 h-32 bg-luxury-secondary/10 rounded-full blur-3xl animate-float pointer-events-none" />
            <div className="fixed bottom-20 left-20 w-24 h-24 bg-luxury-accent/10 rounded-full blur-2xl animate-float pointer-events-none" style={{ animationDelay: '1s' }} />
        </div>
    )
}

export default Layout
