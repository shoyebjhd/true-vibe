import { NextRequest, NextResponse } from 'next/server'

// Simple OG image generator placeholder
// In production, use @vercel/og or similar library for dynamic images
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const title = searchParams.get('title') || 'TrueVibe AI'
  const description = searchParams.get('description') || 'Discover your perfect color palette'

  // SVG-based OG image
  const svg = `
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#F5F5F0;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#E8E0D5;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="url(#grad)"/>
      
      <!-- Logo/Brand -->
      <circle cx="100" cy="100" r="50" fill="#D4AF37" opacity="0.8"/>
      <text x="100" y="110" font-size="48" font-weight="bold" text-anchor="middle" fill="#1C1917" font-family="serif">T</text>
      
      <!-- Title -->
      <text x="600" y="200" font-size="72" font-weight="bold" text-anchor="middle" fill="#1C1917" font-family="serif" text-length="1000">
        ${title}
      </text>
      
      <!-- Description -->
      <text x="600" y="350" font-size="32" text-anchor="middle" fill="#4A4A4A" font-family="sans-serif" text-length="1100">
        ${description}
      </text>
      
      <!-- Accent line -->
      <rect x="400" y="400" width="400" height="3" fill="#D4AF37"/>
      
      <!-- URL -->
      <text x="600" y="550" font-size="24" text-anchor="middle" fill="#999" font-family="sans-serif">
        truevibe.ai
      </text>
    </svg>
  `

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
