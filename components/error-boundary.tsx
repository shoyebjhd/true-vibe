import React, { Component, ReactNode, ErrorInfo } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, RotateCcw } from 'lucide-react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error: Error | null
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[TrueVibe Error]', error, errorInfo)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center min-h-screen bg-background px-4"
          >
            <div className="max-w-md w-full text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <AlertCircle className="w-16 h-16 text-gold mx-auto mb-6" />
              </motion.div>

              <h1 className="text-3xl font-serif font-bold text-charcoal mb-3">
                Oops! Something went wrong
              </h1>

              <p className="text-stone mb-8">
                We encountered an unexpected error. Don't worry, our team has been notified. Try refreshing the page or come back later.
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 px-6 py-3 bg-charcoal text-cream rounded-lg font-semibold hover:bg-charcoal/90 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Try Again
              </motion.button>

              {process.env.NODE_ENV === 'development' && (
                <details className="mt-8 text-left">
                  <summary className="cursor-pointer text-sm text-stone hover:text-charcoal">
                    Error details
                  </summary>
                  <pre className="mt-4 p-4 bg-muted/50 rounded text-xs overflow-auto max-h-48">
                    {this.state.error?.message}
                  </pre>
                </details>
              )}
            </div>
          </motion.div>
        )
      )
    }

    return this.props.children
  }
}
