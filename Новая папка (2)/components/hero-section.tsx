"use client"

import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video/Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/professional-businessman-in-white-shirt-gesturing-.png')`,
          }}
        >
          <div className="absolute inset-0 bg-slate-900/60"></div>
        </div>
      </div>

      {/* Video Play Button Overlay */}
      <div className="absolute inset-0 z-10 flex items-center justify-center">
        <button className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 border-2 border-white/30">
          <Play className="w-8 h-8 text-white ml-1" fill="white" />
        </button>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-left">
        <div className="max-w-2xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-6">
            Let AI handle
            <br />
            the market for you
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
            Discover the #1 mistake traders make — and how we help
            <br />
            you solve it. Watch the video to find out how.
          </p>

          <Button
            className="bg-white text-slate-900 hover:bg-gray-100 font-medium px-8 py-4 rounded-full text-lg"
            size="lg"
          >
            Play the video
          </Button>
        </div>
      </div>
    </section>
  )
}
