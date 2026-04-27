"use client"

import { motion } from "framer-motion"
import { Share2, Twitter, Instagram, Mail } from "lucide-react"
import { useState } from "react"

interface FooterProps {
  showShare?: boolean
}

export function Footer({ showShare = false }: FooterProps) {
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    const shareUrl = window.location.href
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: "TrueVibe AI - My Color Analysis",
          text: "I just discovered my personal color palette with TrueVibe AI!",
          url: shareUrl,
        })
      } catch {
        // User cancelled or share failed
      }
    } else {
      await navigator.clipboard.writeText(shareUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Share section */}
        {showShare && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center pb-12 mb-12 border-b border-border"
          >
            <h3 className="font-serif text-2xl text-charcoal mb-3">Share Your Results</h3>
            <p className="text-stone mb-6">Let your friends discover their perfect palette too</p>
            
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-3 px-6 py-3 bg-charcoal text-cream rounded-sm hover:bg-gold transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>{copied ? "Link Copied!" : "Share Result"}</span>
            </button>
          </motion.div>
        )}

        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h4 className="font-serif text-xl text-charcoal mb-3">TrueVibe AI</h4>
            <p className="text-sm text-stone leading-relaxed max-w-sm">
              Discover your most flattering colors with AI-powered personal color analysis. 
              Elevate your style and confidence with your perfect palette.
            </p>
          </div>

          {/* Links */}
          <div>
            <h5 className="text-sm font-medium text-charcoal mb-4">Company</h5>
            <ul className="space-y-2">
              {["About", "Blog", "Careers", "Press"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-stone hover:text-gold transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-sm font-medium text-charcoal mb-4">Support</h5>
            <ul className="space-y-2">
              {["Help Center", "Privacy Policy", "Terms of Service", "Contact"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-stone hover:text-gold transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-12 mt-12 border-t border-border">
          <p className="text-xs text-stone">
            © {currentYear} TrueVibe AI. All rights reserved.
          </p>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {[
              { icon: Twitter, label: "Twitter" },
              { icon: Instagram, label: "Instagram" },
              { icon: Mail, label: "Email" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="p-2 text-stone hover:text-gold transition-colors"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
