import { Link } from 'react-router-dom'
import { Wallet } from 'lucide-react'
import PublicNav from '../layout/PublicNav'

const AuthLayout = ({ children }) => {
    return (
        <>
            <PublicNav />
            <div className="pt-16 min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
                <div className="sm:mx-auto sm:w-full sm:max-w-md">
                    <Link to="/" className="flex justify-center">
                        <div className="flex items-center gap-x-2">
                            <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                                <Wallet className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold text-gray-900">AI ExpenseTracker</span>
                        </div>
                    </Link>
                    <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
                        Manage your expenses smarter
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        AI-powered expense tracking with intelligent insights
                    </p>
                </div>

                <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                    <div className="bg-white py-8 px-4 shadow-lg sm:rounded-lg sm:px-10">
                        {children}
                    </div>
                </div>
            </div>
        </>
    )
}

export default AuthLayout
