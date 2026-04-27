"use client"

import { motion } from "framer-motion"
import { SeasonalProfile } from "./seasonal-profile"
import { ColorPalette } from "./color-palette"
import { VirtualDrape } from "./virtual-drape"
import { StyleGuide } from "./style-guide"
import { AffiliateProducts } from "./affiliate-products"
import { BeautyScore } from "./beauty-score"
import { AchievementBadges } from "./achievement-badges"
import { BeforeAfterComparison } from "./before-after-comparison"
import { SocialShareSection } from "./social-share"
import { InteractiveColorScene } from "./interactive-color-scene"
import { ColorHarmonyChecker } from "./color-harmony-checker"
import { MoodBoardGallery } from "./mood-board-gallery"
import { ColorMatchingChallenge } from "./color-matching-challenge"
import { FriendPaletteComparison } from "./friend-palette-comparison"
import { CelebrityLookalike } from "./celebrity-lookalike"
import { CardSection } from "@/components/ui/card-section"
import { PremiumAccordion } from "@/components/ui/accordion-premium"
import { ParallaxSection } from "@/components/ui/parallax-section"
import { ProgressRail } from "@/components/ui/progress-rail"
import { Palette, Sparkles, Users, Share2, Award } from "lucide-react"

interface ResultsDashboardProps {
  uploadedImage: string
}

// Mock data for demonstration
const mockSeasonData = {
  season: "Deep Winter",
  subtype: "Cool & Striking",
  description: "You have a striking, high-contrast appearance with cool undertones. Deep, saturated colors with blue undertones complement your natural coloring beautifully.",
  characteristics: [
    "Cool skin undertone with pink or blue hues",
    "High contrast between hair, eyes, and skin",
    "Dark hair with cool or neutral tones",
    "Clear, bright eyes with defined limbal ring",
  ],
}

const mockPaletteColors = [
  { hex: "#1C1917", name: "Onyx Black", category: "Neutrals" },
  { hex: "#F5F5F4", name: "Pure White", category: "Neutrals" },
  { hex: "#78716C", name: "Cool Taupe", category: "Neutrals" },
  { hex: "#991B1B", name: "True Red", category: "Accents" },
  { hex: "#1E3A8A", name: "Royal Blue", category: "Core" },
  { hex: "#581C87", name: "Deep Purple", category: "Core" },
  { hex: "#14532D", name: "Emerald", category: "Core" },
  { hex: "#0F766E", name: "Teal", category: "Core" },
  { hex: "#BE185D", name: "Magenta", category: "Accents" },
  { hex: "#4338CA", name: "Indigo", category: "Core" },
  { hex: "#0369A1", name: "Sapphire", category: "Core" },
  { hex: "#831843", name: "Burgundy", category: "Accents" },
]

const mockDrapeColors = [
  { hex: "#1C1917", name: "Classic Black" },
  { hex: "#F5F5F4", name: "Pure White" },
  { hex: "#1E3A8A", name: "Royal Blue" },
  { hex: "#991B1B", name: "True Red" },
  { hex: "#581C87", name: "Deep Purple" },
  { hex: "#14532D", name: "Emerald" },
  { hex: "#BE185D", name: "Hot Pink" },
  { hex: "#0F766E", name: "Teal" },
]

const mockStyleRecommendations = [
  {
    category: "Eyewear",
    items: [
      {
        name: "Bold Black Frames",
        description: "Strong, geometric shapes that complement your high contrast features",
        colors: ["#1C1917", "#292524"],
      },
      {
        name: "Silver Metal Frames",
        description: "Cool-toned metals that harmonize with your undertone",
        colors: ["#A8A29E", "#D4D4D8"],
      },
      {
        name: "Navy Acetate",
        description: "Rich blue tones that echo your best palette colors",
        colors: ["#1E3A8A", "#1E40AF"],
      },
    ],
  },
  {
    category: "Makeup",
    items: [
      {
        name: "Berry Lip Colors",
        description: "Deep berries and true reds with blue undertones",
        colors: ["#991B1B", "#831843", "#BE185D"],
      },
      {
        name: "Cool Contour",
        description: "Taupe-based shades for natural-looking definition",
        colors: ["#78716C", "#57534E"],
      },
      {
        name: "Plum Eyeshadow",
        description: "Smoky purples and cool metallics for evening looks",
        colors: ["#581C87", "#4338CA", "#A8A29E"],
      },
    ],
  },
  {
    category: "Jewelry",
    items: [
      {
        name: "Silver & Platinum",
        description: "Cool metals that enhance your natural coloring",
        colors: ["#D4D4D8", "#A8A29E"],
      },
      {
        name: "Sapphires & Emeralds",
        description: "Deep jewel tones that complement your palette",
        colors: ["#1E3A8A", "#14532D", "#581C87"],
      },
    ],
  },
]

const mockProducts = [
  { id: "1", name: "Velvet Matte Lipstick", brand: "NARS", category: "Lips", price: "$34", color: "Dragon Girl", colorHex: "#991B1B", image: "" },
  { id: "2", name: "Silk Blouse", brand: "Theory", category: "Tops", price: "$295", color: "Sapphire", colorHex: "#1E3A8A", image: "" },
  { id: "3", name: "Cashmere Sweater", brand: "Everlane", category: "Tops", price: "$145", color: "Deep Purple", colorHex: "#581C87", image: "" },
  { id: "4", name: "Liquid Liner", brand: "Stila", category: "Eyes", price: "$24", color: "Intense Black", colorHex: "#1C1917", image: "" },
  { id: "5", name: "Wool Coat", brand: "Max Mara", category: "Outerwear", price: "$1,290", color: "Emerald", colorHex: "#14532D", image: "" },
  { id: "6", name: "Satin Scarf", brand: "Hermès", category: "Accessories", price: "$495", color: "Berry", colorHex: "#831843", image: "" },
  { id: "7", name: "Blush Palette", brand: "Charlotte Tilbury", category: "Face", price: "$65", color: "Pink Pop", colorHex: "#BE185D", image: "" },
  { id: "8", name: "Tailored Blazer", brand: "Reformation", category: "Outerwear", price: "$298", color: "Classic Black", colorHex: "#1C1917", image: "" },
]

export function ResultsDashboard({ uploadedImage }: ResultsDashboardProps) {
  const dashboardSteps = [
    { id: 1, title: "Beauty Profile", description: "Your analysis" },
    { id: 2, title: "Color Palette", description: "Personalized colors" },
    { id: 3, title: "Style Guide", description: "Recommendations" },
    { id: 4, title: "Share & Save", description: "Your results" },
  ]

  const paletteAccordionItems = [
    {
      id: "core",
      title: "Core Palette Colors",
      description: "Primary colors that suit you best",
      content: (
        <div className="space-y-3">
          <p className="text-sm text-stone mb-4">
            These core colors should form the foundation of your wardrobe. They complement your undertone and create harmony with your natural coloring.
          </p>
          <div className="grid grid-cols-4 gap-3">
            {mockPaletteColors.filter(c => c.category === "Core").map((color) => (
              <div key={color.hex} className="space-y-1">
                <div className="w-full h-12 rounded-lg border-2 border-gold/30" style={{ backgroundColor: color.hex }} />
                <p className="text-xs font-medium text-charcoal dark:text-cream">{color.name}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "neutrals",
      title: "Neutral Foundation",
      description: "Background and layering colors",
      content: (
        <div className="space-y-3">
          <p className="text-sm text-stone mb-4">
            Neutrals create the foundation of your wardrobe. These timeless shades work with almost everything.
          </p>
          <div className="grid grid-cols-3 gap-3">
            {mockPaletteColors.filter(c => c.category === "Neutrals").map((color) => (
              <div key={color.hex} className="space-y-1">
                <div className="w-full h-12 rounded-lg border-2 border-gold/30" style={{ backgroundColor: color.hex }} />
                <p className="text-xs font-medium text-charcoal dark:text-cream">{color.name}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: "accents",
      title: "Accent Colors",
      description: "Pop and personality",
      content: (
        <div className="space-y-3">
          <p className="text-sm text-stone mb-4">
            Use accent colors to add personality and draw attention to your best features.
          </p>
          <div className="grid grid-cols-3 gap-3">
            {mockPaletteColors.filter(c => c.category === "Accents").map((color) => (
              <div key={color.hex} className="space-y-1">
                <div className="w-full h-12 rounded-lg border-2 border-gold/30" style={{ backgroundColor: color.hex }} />
                <p className="text-xs font-medium text-charcoal dark:text-cream">{color.name}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
  ]

  return (
    <section className="py-16 md:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Progress Rail */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <ProgressRail steps={dashboardSteps} currentStep={2} orientation="horizontal" />
        </motion.div>

        {/* Header Section */}
        <ParallaxSection depth="shallow" className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-charcoal dark:text-cream mb-4">
              Your Color Story
            </h2>
            <p className="text-base md:text-lg text-stone max-w-3xl mx-auto leading-relaxed">
              We&apos;ve analyzed your unique features to create a personalized color palette and style guide designed to enhance your natural beauty.
            </p>
          </motion.div>
        </ParallaxSection>

        {/* Beauty Score & Achievements - Top Priority */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <ParallaxSection depth="medium" className="lg:col-span-1">
            <BeautyScore score={87} confidence={94} />
          </ParallaxSection>
          <ParallaxSection depth="medium" className="lg:col-span-2">
            <AchievementBadges />
          </ParallaxSection>
        </div>

        {/* Before/After Slider */}
        <ParallaxSection depth="deep" className="mb-8">
          <BeforeAfterComparison beforeImage={uploadedImage} afterColor="#1E3A8A" />
        </ParallaxSection>

        {/* Main Palette Section with Accordion */}
        <ParallaxSection depth="medium" className="mb-8">
          <CardSection
            title="Your Personalized Palette"
            description="Explore your color categories and build your wardrobe"
            icon={<Palette className="w-6 h-6" />}
            highlight
            delay={0.2}
          >
            <PremiumAccordion items={paletteAccordionItems} defaultOpen="core" />
          </CardSection>
        </ParallaxSection>

        {/* Bento Grid - Seasonal Profile & Core Features */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Seasonal Profile */}
          <ParallaxSection depth="shallow" className="lg:row-span-2">
            <SeasonalProfile {...mockSeasonData} />
          </ParallaxSection>

          {/* Virtual Drape */}
          <ParallaxSection depth="medium" className="lg:col-span-2">
            <VirtualDrape uploadedImage={uploadedImage} drapeColors={mockDrapeColors} />
          </ParallaxSection>

          {/* Color Harmony */}
          <ParallaxSection depth="medium" className="lg:col-span-2">
            <ColorHarmonyChecker
              primaryColor={mockPaletteColors[0].hex}
              secondaryColor={mockPaletteColors[1].hex}
              tertiaryColor={mockPaletteColors[2].hex}
            />
          </ParallaxSection>
        </div>
        </div>

        {/* Before/After Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <BeforeAfterComparison beforeImage={uploadedImage} afterColor="#1E3A8A" />
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Left column - Seasonal Profile */}
          <div className="lg:row-span-2">
            <SeasonalProfile {...mockSeasonData} />
          </div>

          {/* Center & Right - Color Palette */}
          <div className="lg:col-span-2">
            <ColorPalette colors={mockPaletteColors} />
          </div>

          {/* Virtual Drape */}
          <div className="lg:col-span-2">
            <VirtualDrape 
              uploadedImage={uploadedImage} 
              drapeColors={mockDrapeColors} 
            />
          </div>
        </div>

        {/* Interactive 3D Scenes */}
        <ParallaxSection depth="medium" className="mb-8">
          <CardSection
            title="Try Before You Buy"
            description="Visualize your palette in different environments"
            icon={<Sparkles className="w-6 h-6" />}
            delay={0.4}
          >
            <InteractiveColorScene colors={mockPaletteColors.slice(0, 3).map((c) => c.hex)} />
          </CardSection>
        </ParallaxSection>

        {/* Style Guide */}
        <ParallaxSection depth="shallow" className="mb-8">
          <CardSection
            title="Style Recommendations"
            description="Tailored suggestions for your unique features"
            delay={0.5}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <StyleGuide recommendations={mockStyleRecommendations} />
            </div>
          </CardSection>
        </ParallaxSection>

        {/* Social & Community Features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Social Sharing */}
          <ParallaxSection depth="medium">
            <CardSection
              title="Share Your Results"
              description="Inspire your friends with your new palette"
              icon={<Share2 className="w-6 h-6" />}
              delay={0.6}
            >
              <SocialShareSection season={mockSeasonData.season} score={87} colors={mockPaletteColors.slice(0, 3).map((c) => c.hex)} />
            </CardSection>
          </ParallaxSection>

          {/* Challenges & Achievements */}
          <ParallaxSection depth="medium">
            <CardSection
              title="Challenges & Rewards"
              description="Earn achievements while exploring colors"
              icon={<Award className="w-6 h-6" />}
              delay={0.7}
            >
              <ColorMatchingChallenge />
            </CardSection>
          </ParallaxSection>
        </div>

        {/* Community Features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Mood Board */}
          <ParallaxSection depth="shallow">
            <MoodBoardGallery />
          </ParallaxSection>

          {/* Friend Comparison */}
          <ParallaxSection depth="shallow">
            <FriendPaletteComparison />
          </ParallaxSection>
        </div>

        {/* Celebrity Match */}
        <ParallaxSection depth="deep" className="mb-8">
          <CardSection
            title="Your Celebrity Color Twin"
            description="Discover celebrities with similar color palettes"
            icon={<Users className="w-6 h-6" />}
            highlight
            delay={0.9}
          >
            <CelebrityLookalike />
          </CardSection>
        </ParallaxSection>

        {/* Affiliate Products - Last Section */}
        <ParallaxSection depth="shallow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
          >
            <AffiliateProducts products={mockProducts} />
          </motion.div>
        </ParallaxSection>
      </div>
    </section>
  )
}
