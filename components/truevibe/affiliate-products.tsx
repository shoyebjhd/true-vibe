"use client"

import { motion } from "framer-motion"
import { ExternalLink, Heart, ShoppingBag } from "lucide-react"
import { useState } from "react"

interface Product {
  id: string
  name: string
  brand: string
  category: string
  price: string
  color: string
  colorHex: string
  image: string
}

interface AffiliateProductsProps {
  products: Product[]
}

export function AffiliateProducts({ products }: AffiliateProductsProps) {
  const [likedProducts, setLikedProducts] = useState<Set<string>>(new Set())
  const [selectedCategory, setSelectedCategory] = useState<string>("All")

  const categories = ["All", ...new Set(products.map(p => p.category))]
  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter(p => p.category === selectedCategory)

  const toggleLike = (id: string) => {
    setLikedProducts(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-card border border-border rounded-lg p-6 shadow-lg"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <ShoppingBag className="w-5 h-5 text-gold" />
          <div>
            <h3 className="font-serif text-2xl text-charcoal">Shop Your Colors</h3>
            <p className="text-sm text-stone mt-1">Products curated for your palette</p>
          </div>
        </div>

        {/* Category filter */}
        <div className="flex gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 text-xs rounded-full transition-all duration-200 ${
                selectedCategory === cat
                  ? "bg-charcoal text-cream"
                  : "bg-secondary text-stone hover:bg-muted"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            className="group relative bg-secondary/30 rounded-lg overflow-hidden"
          >
            {/* Product image */}
            <div className="relative aspect-square bg-gradient-to-br from-secondary to-muted">
              {/* Placeholder for product image */}
              <div 
                className="absolute inset-0 opacity-20"
                style={{ backgroundColor: product.colorHex }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-16 h-16 rounded-full shadow-lg"
                  style={{ backgroundColor: product.colorHex }}
                />
              </div>

              {/* Like button */}
              <button
                onClick={() => toggleLike(product.id)}
                className="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${
                    likedProducts.has(product.id)
                      ? "fill-red-500 text-red-500"
                      : "text-charcoal"
                  }`}
                />
              </button>

              {/* Color badge */}
              <div className="absolute bottom-2 left-2 flex items-center gap-1.5 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full">
                <div
                  className="w-3 h-3 rounded-full border border-white shadow-sm"
                  style={{ backgroundColor: product.colorHex }}
                />
                <span className="text-[10px] font-medium text-charcoal">{product.color}</span>
              </div>
            </div>

            {/* Product info */}
            <div className="p-3">
              <p className="text-[10px] uppercase tracking-wider text-stone">{product.brand}</p>
              <p className="text-sm font-medium text-charcoal mt-0.5 line-clamp-1">{product.name}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-sm font-medium text-charcoal">{product.price}</span>
                <button className="flex items-center gap-1 text-xs text-gold hover:text-charcoal transition-colors">
                  <span>Shop</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Disclaimer */}
      <p className="text-xs text-stone text-center mt-6">
        We may earn a commission from purchases made through these links.
      </p>
    </motion.div>
  )
}
