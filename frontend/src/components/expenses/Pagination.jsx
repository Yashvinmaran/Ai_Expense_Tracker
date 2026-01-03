
import { LuxuryButton } from '../ui/PremiumComponents'
import { ChevronLeft, ChevronRight, Crown, Sparkles } from 'lucide-react'

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    const getVisiblePages = () => {
        const delta = 2
        const range = []
        const rangeWithDots = []

        for (let i = Math.max(2, currentPage - delta);
            i <= Math.min(totalPages - 1, currentPage + delta);
            i++) {
            range.push(i)
        }

        if (currentPage - delta > 2) {
            rangeWithDots.push(1, '...')
        } else {
            rangeWithDots.push(1)
        }

        rangeWithDots.push(...range)

        if (currentPage + delta < totalPages - 1) {
            rangeWithDots.push('...', totalPages)
        } else if (totalPages > 1) {
            rangeWithDots.push(totalPages)
        }

        return rangeWithDots
    }

    if (totalPages <= 1) return null

    return (
        <div className="bg-luxury-glass border border-luxury-glass-border rounded-luxury p-6 backdrop-blur-sm animate-fade-in-up">
            <div className="flex items-center justify-between">
                {/* Premium Page Info */}
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                        <Crown className="h-5 w-5 text-luxury-accent" />
                        <p className="text-sm text-luxury-secondary font-medium">
                            Premium Collection
                        </p>
                    </div>
                    <div className="h-4 w-px bg-luxury-glass-border" />
                    <p className="text-sm text-luxury-surface/70">
                        Page <span className="font-semibold text-luxury-accent">{currentPage}</span> of{' '}
                        <span className="font-semibold text-luxury-secondary">{totalPages}</span>
                    </p>
                </div>

                {/* Luxury Navigation */}
                <div className="flex items-center gap-3">
                    {/* Previous Button */}
                    <LuxuryButton
                        variant={currentPage === 1 ? 'ghost' : 'outline'}
                        size="sm"
                        onClick={() => onPageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Previous
                    </LuxuryButton>

                    {/* Premium Page Numbers */}
                    <div className="flex items-center gap-2">
                        {getVisiblePages().map((page, index) => (
                            <div key={index}>
                                {page === '...' ? (
                                    <div className="flex items-center justify-center w-10 h-10">
                                        <div className="flex items-center gap-1">
                                            <Sparkles className="h-3 w-3 text-luxury-surface/50" />
                                            <span className="text-sm text-luxury-surface/50">...</span>
                                            <Sparkles className="h-3 w-3 text-luxury-surface/50" />
                                        </div>
                                    </div>
                                ) : (
                                    <LuxuryButton
                                        variant={currentPage === page ? 'primary' : 'ghost'}
                                        size="sm"
                                        onClick={() => onPageChange(page)}
                                        className={`min-w-[2.5rem] h-10 ${currentPage === page ? 'animate-glow' : ''}`}
                                    >
                                        {page}
                                    </LuxuryButton>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Next Button */}
                    <LuxuryButton
                        variant={currentPage === totalPages ? 'ghost' : 'outline'}
                        size="sm"
                        onClick={() => onPageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className={`${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        Next
                        <ChevronRight className="h-4 w-4 ml-1" />
                    </LuxuryButton>
                </div>
            </div>

            {/* Premium Progress Indicator */}
            <div className="mt-4 pt-4 border-t border-luxury-glass-border">
                <div className="flex items-center justify-between text-xs text-luxury-surface/70">
                    <span>Premium Progress</span>
                    <span>{Math.round((currentPage / totalPages) * 100)}% Complete</span>
                </div>
                <div className="mt-2 w-full bg-luxury-glass-border rounded-full h-2">
                    <div
                        className="bg-premium-gradient h-2 rounded-full transition-all duration-500 ease-out animate-glow"
                        style={{ width: `${(currentPage / totalPages) * 100}%` }}
                    />
                </div>
            </div>
        </div>
    )
}

export default Pagination
