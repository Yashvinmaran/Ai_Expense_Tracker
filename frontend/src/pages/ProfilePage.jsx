// ========================================
// Profile Page - Real Data Integration
// ========================================

import React, { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { profileService } from '../services/profileService'
import { expenseService } from '../services/expenseService'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import { formatCurrency } from '../utils/cn'
import {
    User,
    Edit,
    Save,
    X,
    Upload,
    Trash2,
    Download,
    Shield,
    Bell,
    Settings,
    Calendar,
    MapPin,
    Globe,
    Mail,
    Phone,
    Camera,
    AlertTriangle,
    CheckCircle,
    Eye,
    EyeOff,
    Loader
} from 'lucide-react'

const ProfilePage = () => {
    const { user } = useAuth()
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState(null)
    const [success, setSuccess] = useState(null)

    // Profile data states
    const [profile, setProfile] = useState(null)
    const [userSettings, setUserSettings] = useState(null)
    const [userStats, setUserStats] = useState(null)

    // UI states
    const [isEditing, setIsEditing] = useState(false)
    const [isEditingPreferences, setIsEditingPreferences] = useState(false)
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
    const [deletePassword, setDeletePassword] = useState('')
    const [actionLoading, setActionLoading] = useState({})

    // Form states
    const [editForm, setEditForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        bio: '',
        dateOfBirth: '',
        location: '',
        website: ''
    })

    const [preferencesForm, setPreferencesForm] = useState({
        currency: 'USD',
        language: 'English',
        timezone: 'America/New_York',
        dateFormat: 'MM/DD/YYYY',
        notifications: {
            email: true,
            push: true,
            weeklyReport: true,
            budgetAlerts: true,
            expenseReminders: true,
            securityAlerts: true
        },
        privacy: {
            profileVisibility: 'private',
            shareAnalytics: false,
            dataCollection: true
        },
        dashboard: {
            defaultView: 'overview',
            compactMode: false,
            showTips: true
        }
    })

    useEffect(() => {
        if (user) {
            fetchProfileData()
        }
    }, [user])

    const fetchProfileData = async () => {
        try {
            setLoading(true)
            setError(null)

            // Fetch profile data in parallel
            const [profileResponse, settingsResponse, statsResponse] = await Promise.allSettled([
                profileService.getCurrentProfile(),
                profileService.getUserSettings(user?.id),
                getUserStats()
            ])

            // Process profile data
            if (profileResponse.status === 'fulfilled' && profileResponse.value.success) {
                const profileData = profileResponse.value.data
                setProfile(profileData)

                // Initialize form with profile data
                setEditForm({
                    firstName: profileData.firstName || '',
                    lastName: profileData.lastName || '',
                    email: profileData.email || '',
                    phone: profileData.phone || '',
                    bio: profileData.bio || '',
                    dateOfBirth: profileData.dateOfBirth || '',
                    location: profileData.location || '',
                    website: profileData.website || ''
                })
            }

            // Process user settings
            if (settingsResponse.status === 'fulfilled' && settingsResponse.value.success) {
                const settingsData = settingsResponse.value.data
                setUserSettings(settingsData)
                setPreferencesForm({
                    currency: settingsData.currency || 'USD',
                    language: settingsData.language || 'English',
                    timezone: settingsData.timezone || 'America/New_York',
                    dateFormat: settingsData.dateFormat || 'MM/DD/YYYY',
                    notifications: settingsData.notifications || preferencesForm.notifications,
                    privacy: settingsData.privacy || preferencesForm.privacy,
                    dashboard: settingsData.dashboard || preferencesForm.dashboard
                })
            }

            // Process user stats
            if (statsResponse.status === 'fulfilled' && statsResponse.value) {
                setUserStats(statsResponse.value)
            }

        } catch (error) {
            console.error('Failed to fetch profile data:', error)
            setError(`Failed to load profile data: ${error.message || 'Please check your connection and try again.'}`)
            setProfile(null)
            setUserSettings(null)
            setUserStats(null)
        } finally {
            setLoading(false)
        }
    }

    const getUserStats = async () => {
        try {
            // Get expense statistics
            const expenseStats = await expenseService.getExpenseStats(user?.id)

            if (expenseStats.success) {
                const stats = expenseStats.data
                return {
                    totalExpenses: stats.totalAmount || 0,
                    totalTransactions: stats.totalCount || 0,
                    accountAge: stats.accountAge || '0 months',
                    averageMonthly: stats.averageMonthly || 0
                }
            }
        } catch (error) {
            console.error('Failed to get user stats:', error)
        }

        // Return empty stats on error
        return {
            totalExpenses: 0,
            totalTransactions: 0,
            accountAge: '0 months',
            averageMonthly: 0
        }
    }

    const handleSaveProfile = async () => {
        try {
            setSaving(true)
            setError(null)

            const response = await profileService.updateProfile(user?.id, editForm)

            if (response.success) {
                setProfile(response.data)
                setIsEditing(false)
                setSuccess('Profile updated successfully!')
                setTimeout(() => setSuccess(null), 3000)
            } else {
                throw new Error(response.error || 'Failed to update profile')
            }
        } catch (error) {
            console.error('Failed to update profile:', error)
            setError('Failed to update profile. Please try again.')
        } finally {
            setSaving(false)
        }
    }

    const handleSavePreferences = async () => {
        try {
            setSaving(true)
            setError(null)

            const response = await profileService.updateUserPreferences(user?.id, preferencesForm)

            if (response.success) {
                setUserSettings(response.data)
                setIsEditingPreferences(false)
                setSuccess('Preferences updated successfully!')
                setTimeout(() => setSuccess(null), 3000)
            } else {
                throw new Error(response.error || 'Failed to update preferences')
            }
        } catch (error) {
            console.error('Failed to update preferences:', error)
            setError('Failed to update preferences. Please try again.')
        } finally {
            setSaving(false)
        }
    }

    const handleProfilePictureUpload = async (event) => {
        const file = event.target.files[0]
        if (!file) return

        try {
            setActionLoading({ upload: true })

            const response = await profileService.uploadProfilePicture(user?.id, file)

            if (response.success) {
                setProfile(prev => ({ ...prev, profilePicture: response.data.profilePicture }))
                setSuccess('Profile picture updated successfully!')
                setTimeout(() => setSuccess(null), 3000)
            } else {
                throw new Error(response.error || 'Failed to upload profile picture')
            }
        } catch (error) {
            console.error('Failed to upload profile picture:', error)
            setError('Failed to upload profile picture. Please try again.')
        } finally {
            setActionLoading({ upload: false })
        }
    }

    const handleDeleteProfilePicture = async () => {
        try {
            setActionLoading({ deletePicture: true })

            const response = await profileService.deleteProfilePicture(user?.id)

            if (response.success) {
                setProfile(prev => ({ ...prev, profilePicture: null }))
                setSuccess('Profile picture deleted successfully!')
                setTimeout(() => setSuccess(null), 3000)
            } else {
                throw new Error(response.error || 'Failed to delete profile picture')
            }
        } catch (error) {
            console.error('Failed to delete profile picture:', error)
            setError('Failed to delete profile picture. Please try again.')
        } finally {
            setActionLoading({ deletePicture: false })
        }
    }

    const handleExportData = async () => {
        try {
            setActionLoading({ export: true })

            const response = await profileService.exportUserData(user?.id, 'json')

            if (response.success) {
                // Create and download file
                const blob = new Blob([JSON.stringify(response.data, null, 2)], { type: 'application/json' })
                const url = URL.createObjectURL(blob)
                const link = document.createElement('a')
                link.href = url
                link.download = `expense-tracker-data-${new Date().toISOString().split('T')[0]}.json`
                document.body.appendChild(link)
                link.click()
                document.body.removeChild(link)
                URL.revokeObjectURL(url)

                setSuccess('Data exported successfully!')
                setTimeout(() => setSuccess(null), 3000)
            } else {
                throw new Error(response.error || 'Failed to export data')
            }
        } catch (error) {
            console.error('Failed to export data:', error)
            setError('Failed to export data. Please try again.')
        } finally {
            setActionLoading({ export: false })
        }
    }

    const handleDeleteAccount = async () => {
        if (!deletePassword) {
            setError('Please enter your password to confirm account deletion.')
            return
        }

        try {
            setActionLoading({ delete: true })

            const response = await profileService.deleteAccount(user?.id, deletePassword)

            if (response.success) {
                // Redirect to login or show success message
                alert('Account deleted successfully. You will be redirected to the login page.')
                // In a real app, you would handle logout and redirect
                window.location.href = '/login'
            } else {
                throw new Error(response.error || 'Failed to delete account')
            }
        } catch (error) {
            console.error('Failed to delete account:', error)
            setError('Failed to delete account. Please check your password and try again.')
        } finally {
            setActionLoading({ delete: false })
            setShowDeleteConfirm(false)
            setDeletePassword('')
        }
    }

    const getInitials = () => {
        if (!profile) return 'U'
        const firstName = profile.firstName || ''
        const lastName = profile.lastName || ''
        return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || 'U'
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-96">
                <div className="text-center">
                    <LoadingSpinner size="large" />
                    <p className="text-luxury-secondary mt-4 animate-pulse">Loading your profile...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="text-center">
                <h1 className="text-4xl font-bold text-luxury-secondary mb-4">Profile Settings</h1>
                <p className="text-luxury-surface/70">Manage your account and preferences</p>
            </div>

            {/* Success Message */}
            {success && (
                <div className="luxury-card border-luxury-success bg-luxury-success/10">
                    <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-luxury-success" />
                        <p className="text-luxury-success">{success}</p>
                    </div>
                </div>
            )}

            {/* Error Message */}
            {error && (
                <div className="luxury-card border-luxury-warning bg-luxury-warning/10">
                    <div className="flex items-center gap-3">
                        <AlertTriangle className="w-5 h-5 text-luxury-warning" />
                        <p className="text-luxury-surface">{error}</p>
                    </div>
                </div>
            )}

            {/* Profile Overview */}
            <div className="luxury-card">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                        <User className="w-5 h-5 text-luxury-secondary" />
                        <h3 className="text-xl font-semibold text-luxury-secondary">Profile Information</h3>
                    </div>
                    {!isEditing ? (
                        <button
                            onClick={() => setIsEditing(true)}
                            className="luxury-button"
                        >
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Profile
                        </button>
                    ) : (
                        <div className="space-x-3">
                            <button
                                onClick={handleSaveProfile}
                                disabled={saving}
                                className="luxury-button"
                            >
                                {saving ? (
                                    <Loader className="w-4 h-4 mr-2 animate-spin" />
                                ) : (
                                    <Save className="w-4 h-4 mr-2" />
                                )}
                                Save Changes
                            </button>
                            <button
                                onClick={() => {
                                    setIsEditing(false)
                                    setEditForm({
                                        firstName: profile?.firstName || '',
                                        lastName: profile?.lastName || '',
                                        email: profile?.email || '',
                                        phone: profile?.phone || '',
                                        bio: profile?.bio || '',
                                        dateOfBirth: profile?.dateOfBirth || '',
                                        location: profile?.location || '',
                                        website: profile?.website || ''
                                    })
                                }}
                                className="luxury-button-secondary"
                            >
                                <X className="w-4 h-4 mr-2" />
                                Cancel
                            </button>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Profile Picture & Basic Info */}
                    <div className="text-center">
                        <div className="relative w-32 h-32 bg-luxury-primary rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
                            {profile?.profilePicture ? (
                                <img
                                    src={profile.profilePicture}
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <span className="text-4xl font-bold text-luxury-secondary">
                                    {getInitials()}
                                </span>
                            )}
                        </div>
                        <h4 className="text-xl font-semibold text-luxury-secondary mb-2">
                            {profile?.firstName} {profile?.lastName}
                        </h4>
                        <p className="text-luxury-surface/70 mb-4">{profile?.email}</p>
                        <div className="space-y-2">
                            <label className="block">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleProfilePictureUpload}
                                    className="hidden"
                                    id="profile-picture-upload"
                                />
                                <button
                                    onClick={() => document.getElementById('profile-picture-upload').click()}
                                    disabled={actionLoading.upload}
                                    className="luxury-button-secondary w-full"
                                >
                                    {actionLoading.upload ? (
                                        <Loader className="w-4 h-4 mr-2 animate-spin" />
                                    ) : (
                                        <Camera className="w-4 h-4 mr-2" />
                                    )}
                                    Change Photo
                                </button>
                            </label>
                            {profile?.profilePicture && (
                                <button
                                    onClick={handleDeleteProfilePicture}
                                    disabled={actionLoading.deletePicture}
                                    className="luxury-button-secondary w-full text-red-400 hover:text-red-300"
                                >
                                    {actionLoading.deletePicture ? (
                                        <Loader className="w-4 h-4 mr-2 animate-spin" />
                                    ) : (
                                        <Trash2 className="w-4 h-4 mr-2" />
                                    )}
                                    Remove Photo
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Profile Form */}
                    <div className="lg:col-span-2">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-luxury-surface mb-2">First Name</label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={editForm.firstName}
                                        onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                                        className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                                    />
                                ) : (
                                    <p className="p-3 text-luxury-surface/80">{profile?.firstName || 'Not set'}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-luxury-surface mb-2">Last Name</label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={editForm.lastName}
                                        onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                                        className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                                    />
                                ) : (
                                    <p className="p-3 text-luxury-surface/80">{profile?.lastName || 'Not set'}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-luxury-surface mb-2">Email</label>
                                {isEditing ? (
                                    <input
                                        type="email"
                                        value={editForm.email}
                                        onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                        className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                                    />
                                ) : (
                                    <p className="p-3 text-luxury-surface/80">{profile?.email}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-luxury-surface mb-2">Phone Number</label>
                                {isEditing ? (
                                    <input
                                        type="tel"
                                        value={editForm.phone}
                                        onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                                        className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                                    />
                                ) : (
                                    <p className="p-3 text-luxury-surface/80">{profile?.phone || 'Not set'}</p>
                                )}
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-luxury-surface mb-2">Bio</label>
                                {isEditing ? (
                                    <textarea
                                        value={editForm.bio}
                                        onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                                        rows="3"
                                        className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                                    />
                                ) : (
                                    <p className="p-3 text-luxury-surface/80">{profile?.bio || 'No bio added yet'}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-luxury-surface mb-2">Location</label>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        value={editForm.location}
                                        onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                                        className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                                    />
                                ) : (
                                    <p className="p-3 text-luxury-surface/80 flex items-center">
                                        <MapPin className="w-4 h-4 mr-2" />
                                        {profile?.location || 'Not set'}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-luxury-surface mb-2">Website</label>
                                {isEditing ? (
                                    <input
                                        type="url"
                                        value={editForm.website}
                                        onChange={(e) => setEditForm({ ...editForm, website: e.target.value })}
                                        className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                                    />
                                ) : (
                                    <p className="p-3 text-luxury-surface/80 flex items-center">
                                        <Globe className="w-4 h-4 mr-2" />
                                        {profile?.website || 'Not set'}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Account Statistics */}
            {userStats && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="luxury-card text-center">
                        <h4 className="text-lg font-semibold text-luxury-secondary mb-2">Total Spent</h4>
                        <p className="text-3xl font-bold text-luxury-primary">{formatCurrency(userStats.totalExpenses)}</p>
                    </div>
                    <div className="luxury-card text-center">
                        <h4 className="text-lg font-semibold text-luxury-secondary mb-2">Transactions</h4>
                        <p className="text-3xl font-bold text-luxury-accent">{userStats.totalTransactions.toLocaleString()}</p>
                    </div>
                    <div className="luxury-card text-center">
                        <h4 className="text-lg font-semibold text-luxury-secondary mb-2">Account Age</h4>
                        <p className="text-3xl font-bold text-luxury-success">{userStats.accountAge}</p>
                    </div>
                    <div className="luxury-card text-center">
                        <h4 className="text-lg font-semibold text-luxury-secondary mb-2">Monthly Avg</h4>
                        <p className="text-3xl font-bold text-luxury-warning">{formatCurrency(userStats.averageMonthly)}</p>
                    </div>
                </div>
            )}

            {/* Settings & Preferences */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Notification Settings */}
                <div className="luxury-card">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                            <Bell className="w-5 h-5 text-luxury-secondary" />
                            <h3 className="text-xl font-semibold text-luxury-secondary">Notification Preferences</h3>
                        </div>
                        {!isEditingPreferences ? (
                            <button
                                onClick={() => setIsEditingPreferences(true)}
                                className="luxury-button-secondary"
                            >
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                            </button>
                        ) : (
                            <div className="space-x-2">
                                <button
                                    onClick={handleSavePreferences}
                                    disabled={saving}
                                    className="luxury-button"
                                >
                                    {saving ? (
                                        <Loader className="w-4 h-4 mr-2 animate-spin" />
                                    ) : (
                                        <Save className="w-4 h-4 mr-2" />
                                    )}
                                    Save
                                </button>
                                <button
                                    onClick={() => setIsEditingPreferences(false)}
                                    className="luxury-button-secondary"
                                >
                                    <X className="w-4 h-4 mr-2" />
                                    Cancel
                                </button>
                            </div>
                        )}
                    </div>
                    <div className="space-y-4">
                        {Object.entries(preferencesForm.notifications).map(([key, value]) => (
                            <div key={key} className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-luxury-surface capitalize">
                                        {key.replace(/([A-Z])/g, ' $1').trim()}
                                    </p>
                                    <p className="text-sm text-luxury-surface/60">
                                        {getNotificationDescription(key)}
                                    </p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={value}
                                        className="sr-only peer"
                                        disabled={!isEditingPreferences}
                                        onChange={(e) => setPreferencesForm({
                                            ...preferencesForm,
                                            notifications: {
                                                ...preferencesForm.notifications,
                                                [key]: e.target.checked
                                            }
                                        })}
                                    />
                                    <div className="w-11 h-6 bg-luxury-background peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-luxury-primary"></div>
                                </label>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Account Actions */}
                <div className="luxury-card">
                    <div className="flex items-center gap-2 mb-6">
                        <Settings className="w-5 h-5 text-luxury-secondary" />
                        <h3 className="text-xl font-semibold text-luxury-secondary">Account Actions</h3>
                    </div>
                    <div className="space-y-4">
                        <button className="w-full luxury-button justify-start">
                            <Shield className="w-5 h-5 mr-2" />
                            Change Password
                        </button>

                        <button
                            onClick={handleExportData}
                            disabled={actionLoading.export}
                            className="w-full luxury-button justify-start"
                        >
                            {actionLoading.export ? (
                                <Loader className="w-5 h-5 mr-2 animate-spin" />
                            ) : (
                                <Download className="w-5 h-5 mr-2" />
                            )}
                            Export My Data
                        </button>

                        <button className="w-full luxury-button-secondary justify-start">
                            <Eye className="w-5 h-5 mr-2" />
                            Privacy Settings
                        </button>

                        <button
                            onClick={() => setShowDeleteConfirm(true)}
                            className="w-full luxury-button-secondary justify-start text-red-400 hover:text-red-300"
                        >
                            <Trash2 className="w-5 h-5 mr-2" />
                            Delete Account
                        </button>
                    </div>
                </div>
            </div>

            {/* Delete Account Confirmation Modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="luxury-card max-w-md w-full mx-4">
                        <div className="flex items-center gap-3 mb-4">
                            <AlertTriangle className="w-6 h-6 text-red-400" />
                            <h3 className="text-lg font-semibold text-red-400">Delete Account</h3>
                        </div>
                        <p className="text-luxury-surface mb-4">
                            Are you sure you want to delete your account? This action cannot be undone.
                            All your data will be permanently removed.
                        </p>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-luxury-surface mb-2">
                                Enter your password to confirm:
                            </label>
                            <input
                                type="password"
                                value={deletePassword}
                                onChange={(e) => setDeletePassword(e.target.value)}
                                className="w-full p-3 bg-luxury-background border border-luxury-glass-border rounded-lg text-luxury-surface"
                                placeholder="Your password"
                            />
                        </div>
                        <div className="flex space-x-3">
                            <button
                                onClick={handleDeleteAccount}
                                disabled={actionLoading.delete || !deletePassword}
                                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-lg transition-colors disabled:opacity-50"
                            >
                                {actionLoading.delete ? (
                                    <Loader className="w-4 h-4 mr-2 animate-spin inline" />
                                ) : null}
                                Delete Account
                            </button>
                            <button
                                onClick={() => {
                                    setShowDeleteConfirm(false)
                                    setDeletePassword('')
                                }}
                                className="flex-1 luxury-button-secondary"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

// Helper function for notification descriptions
const getNotificationDescription = (key) => {
    const descriptions = {
        email: 'Receive updates via email',
        push: 'Browser push notifications',
        weeklyReport: 'Weekly spending summaries',
        budgetAlerts: 'Overspending warnings',
        expenseReminders: 'Expense entry reminders',
        securityAlerts: 'Security and login notifications'
    }
    return descriptions[key] || 'Notification setting'
}

export default ProfilePage

