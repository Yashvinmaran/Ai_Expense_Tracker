import React from 'react'
import PublicNav from '../components/layout/PublicNav'

const HomePage = () => {
    return (
        <>
            <PublicNav />
            <div className="pt-16 min-h-screen bg-luxury-background">
                <div className="text-center py-16">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-6xl font-bold text-luxury mb-6 animate-fade-in-down">
                            AI Expense Tracker
                        </h1>
                        <p className="text-xl text-luxury-surface/80 mb-12 animate-fade-in-up">
                            Modern, intelligent expense management with luxury design
                        </p>

                        {/* Feature Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                            <div className="luxury-card animate-slide-in-left">
                                <div className="w-12 h-12 bg-luxury-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-6 h-6 text-luxury-background" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-luxury-secondary mb-2">Smart Tracking</h3>
                                <p className="text-luxury-surface/70">AI-powered expense categorization and insights</p>
                            </div>

                            <div className="luxury-card animate-scale-in">
                                <div className="w-12 h-12 bg-luxury-primary rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-6 h-6 text-luxury-secondary" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-luxury-secondary mb-2">Budget Control</h3>
                                <p className="text-luxury-surface/70">Set limits and track spending with real-time alerts</p>
                            </div>

                            <div className="luxury-card animate-slide-in-right">
                                <div className="w-12 h-12 bg-luxury-accent rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-6 h-6 text-luxury-secondary" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-luxury-secondary mb-2">Advanced Analytics</h3>
                                <p className="text-luxury-surface/70">Comprehensive reports and spending trends</p>
                            </div>
                        </div>

                        {/* CTA Section */}
                        <div className="mt-16">
                            <button className="luxury-button text-lg px-8 py-4 hover-lift">
                                Get Started
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HomePage
