'use client';

import React from 'react';
import {
  Wrench, Cpu, CheckCircle2, ShieldCheck, Flame, Volume2,
  Sparkles, Wifi, Radio, MapPin, Key, Trophy, Users, Clock,
  Calendar, Globe2, Compass, Orbit
} from 'lucide-react';

interface ProjectMockupProps {
  slug: string;
  accentColor: string;
}

export default function ProjectMockup({ slug, accentColor }: ProjectMockupProps) {
  switch (slug) {
    case 'statuscraft':
      return (
        <div className="w-full p-4 md:p-5 flex flex-col gap-4 font-mono text-xs select-none">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
              <span className="text-[var(--color-text-primary)] tracking-[0.14em] uppercase text-[10.5px]">
                StatusCraft // Service Hub
              </span>
            </div>
            <span className="text-[9.5px] uppercase tracking-[0.16em]" style={{ color: accentColor }}>
              Live Diagnostics
            </span>
          </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="bg-[#101215] border border-white/[0.09] p-4 space-y-3">
          <div className="flex items-center justify-between text-[9.5px] text-[var(--color-text-muted)]">
            <span>TICKET #SC-8942</span>
            <span className="text-[var(--color-text-primary)] inline-flex items-center gap-1">
              <CheckCircle2 size={10} /> Verified Lab
            </span>
          </div>
              <div className="text-[var(--color-text-primary)] font-sans font-medium text-sm flex items-center gap-2">
                <Cpu size={14} style={{ color: accentColor }} />
                MacBook Pro & iPhone 15 Pro
              </div>
              <p className="text-[var(--color-text-secondary)] text-[11px] font-sans leading-relaxed">
                Hardware inspection, OLED display calibration & battery cycle reset.
              </p>
              <div className="space-y-1.5 pt-2 border-t border-white/[0.06]">
                <div className="flex justify-between text-[9.5px]">
                  <span className="text-[var(--color-text-muted)]">Status</span>
                  <span style={{ color: accentColor }}>Testing Sensors (89%)</span>
                </div>
                <div className="w-full h-px bg-white/10 overflow-hidden">
                  <div className="h-full w-[89%]" style={{ backgroundColor: accentColor }} />
                </div>
              </div>
            </div>

            <div className="bg-[#0e1014] border border-white/[0.09] p-4 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <span className="text-[var(--color-text-muted)] text-[9.5px] tracking-[0.16em] uppercase block">
                  Service Provider
                </span>
                <div className="text-[var(--color-text-primary)] font-sans font-medium text-sm flex items-center gap-2">
                  <Wrench size={13} style={{ color: accentColor }} />
                  iFix Pro Lab Express
                </div>
                <div className="flex items-center gap-2 text-[10px] text-[var(--color-text-secondary)]">
                  <span className="text-[var(--color-text-primary)]">4.9 ★★★★★</span>
                  <span>•</span>
                  <span>15 min avg response</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] text-[10px]">
                <div>
                  <span className="text-[var(--color-text-muted)] block text-[9px] uppercase">Warranty</span>
                  <span className="text-[var(--color-text-primary)]">90 Days</span>
                </div>
                <span
                  className="px-2.5 py-1 border text-[9.5px] uppercase tracking-[0.14em] inline-flex items-center gap-1"
                  style={{ borderColor: `${accentColor}55`, color: accentColor }}
                >
                  <ShieldCheck size={10} /> Ready
                </span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-[9.5px] text-[var(--color-text-muted)]">
            <span>PING: 14ms // TLS 1.3 SECURE</span>
            <span style={{ color: accentColor }}>PORTAL READY</span>
          </div>
        </div>
      );

    case 'tiltop':
      return (
        <div className="w-full p-4 md:p-5 flex flex-col gap-4 font-mono text-xs select-none">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
            <span className="text-[var(--color-text-primary)] tracking-[0.14em] uppercase text-[10.5px] inline-flex items-center gap-2">
              <Sparkles size={12} style={{ color: accentColor }} /> TilTop // Speech Lab
            </span>
            <span className="text-[9.5px] uppercase tracking-[0.16em] inline-flex items-center gap-1.5" style={{ color: accentColor }}>
              <Flame size={10} /> 18-Day Streak
            </span>
          </div>

          <div className="bg-[#0e0c0a] border border-white/[0.09] p-5 space-y-4">
            <div className="flex items-center justify-between text-[9.5px] tracking-[0.14em]">
              <span style={{ color: accentColor }}>PRACTICAL CONVERSATION // B2</span>
              <span className="text-[var(--color-text-muted)]">EN → UZ / RU</span>
            </div>

            <div className="space-y-1.5">
              <div className="font-sans font-medium text-[var(--color-text-primary)] text-base md:text-lg leading-snug">
                &ldquo;Could you recommend a convenient spot to work from?&rdquo;
              </div>
              <p className="font-sans text-[var(--color-text-secondary)] text-xs">
                &ldquo;Ishlash uchun qulayroq joy tavsiya qila olasizmi?&rdquo;
              </p>
            </div>

            <div className="border border-white/[0.08] bg-black/40 p-3 flex items-center gap-3">
              <div
                className="w-7 h-7 border flex items-center justify-center shrink-0"
                style={{ borderColor: `${accentColor}66`, color: accentColor }}
              >
                <Volume2 size={13} />
              </div>
              <div className="flex-1 flex items-center justify-between gap-1 h-5">
                {[30, 62, 42, 78, 48, 72, 28, 86, 58, 38, 68, 44, 62, 82, 34, 52, 28].map((h, i) => (
                  <div
                    key={i}
                    className="w-0.5 md:w-1"
                    style={{
                      height: `${h}%`,
                      backgroundColor: accentColor,
                      opacity: 0.4 + h / 160,
                    }}
                  />
                ))}
              </div>
              <span className="text-[9.5px] text-[var(--color-text-muted)] tabular-nums">0:04 / 0:11</span>
            </div>
          </div>

          <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-[9.5px] text-[var(--color-text-muted)]">
            <span>#CONVERSATIONAL • #PHONETICS 98%</span>
            <span style={{ color: accentColor }}>INTERACTIVE DECK</span>
          </div>
        </div>
      );

    case 'wifi-share':
      return (
        <div className="w-full p-4 md:p-5 flex flex-col gap-4 font-mono text-xs select-none">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
            <span className="text-[var(--color-text-primary)] tracking-[0.14em] uppercase text-[10.5px] inline-flex items-center gap-2">
              <Radio size={12} style={{ color: accentColor }} /> WiFi Share // Mesh Radar
            </span>
            <span className="text-[9.5px] uppercase tracking-[0.16em]" style={{ color: accentColor }}>
              5 Hotspots Nearby
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-[#0b0f14] border border-white/[0.09] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[var(--color-text-primary)] font-sans font-medium text-sm inline-flex items-center gap-2">
                  <Wifi size={13} style={{ color: accentColor }} /> Hub Coworking 5G
                </span>
                <span className="text-[var(--color-text-primary)] text-[9.5px]">98%</span>
              </div>
              <div className="space-y-1 text-[10px] text-[var(--color-text-secondary)]">
                <div className="flex justify-between">
                  <span className="text-[var(--color-text-muted)]">Bandwidth</span>
                  <span className="text-[var(--color-text-primary)]">240 Mbps</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--color-text-muted)]">Distance</span>
                  <span>35 m // 1st floor</span>
                </div>
              </div>
              <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[9.5px]">
                <span className="inline-flex items-center gap-1" style={{ color: accentColor }}>
                  <Key size={10} /> Permission Granted
                </span>
                <span className="text-[var(--color-text-primary)]">ACTIVE</span>
              </div>
            </div>

            <div className="bg-[#0b0f14] border border-white/[0.09] p-4 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--color-text-primary)] font-sans font-medium text-sm inline-flex items-center gap-1.5">
                    <MapPin size={12} style={{ color: accentColor }} /> Artisan Cafe Mesh
                  </span>
                  <span className="text-[var(--color-text-muted)] text-[9.5px]">80m</span>
                </div>
                <p className="text-[var(--color-text-secondary)] text-[11px] font-sans leading-relaxed">
                  Community verified hotspot. Owners allow fast guest connections.
                </p>
              </div>
              <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[9.5px]">
                <span className="text-[var(--color-text-muted)]">WPA3</span>
                <span style={{ color: accentColor }}>REQUEST ACCESS</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-[9.5px] text-[var(--color-text-muted)]">
            <span>GEO: 41.2995° N, 69.2401° E</span>
            <span style={{ color: accentColor }}>MAP READY</span>
          </div>
        </div>
      );

    case 'goalspot':
      return (
        <div className="w-full p-4 md:p-5 flex flex-col gap-4 font-mono text-xs select-none">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
            <span className="text-[var(--color-text-primary)] tracking-[0.14em] uppercase text-[10.5px] inline-flex items-center gap-2">
              <Trophy size={12} style={{ color: accentColor }} /> GoalSpot // Turf Arena
            </span>
            <span className="text-[9.5px] uppercase tracking-[0.16em] inline-flex items-center gap-1.5" style={{ color: accentColor }}>
              <Calendar size={10} /> Live Booking
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-[#0b110d] border border-white/[0.09] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[var(--color-text-primary)] font-sans font-medium text-sm">
                  Arena Pro Stadium #3
                </span>
                <span className="text-[9.5px]" style={{ color: accentColor }}>7v7</span>
              </div>
              <p className="text-[var(--color-text-secondary)] text-[11px] font-sans leading-relaxed">
                FIFA standard artificial pitch, night floodlights, locker rooms.
              </p>
              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between text-[9.5px]">
                  <span className="text-[var(--color-text-muted)] inline-flex items-center gap-1">
                    <Clock size={10} /> Prime Slots
                  </span>
                  <span style={{ color: accentColor }}>19:30 Open</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 text-[9.5px] text-center">
                  <div className="py-1 border border-white/[0.06] text-[var(--color-text-muted)] line-through">18:00</div>
                  <div className="py-1 border text-[var(--color-text-primary)]" style={{ borderColor: accentColor, backgroundColor: `${accentColor}1a` }}>19:30</div>
                  <div className="py-1 border border-white/[0.09] text-[var(--color-text-secondary)]">21:00</div>
                </div>
              </div>
            </div>

            <div className="bg-[#0b110d] border border-white/[0.09] p-4 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <span className="text-[var(--color-text-muted)] text-[9.5px] uppercase tracking-[0.16em] block">
                  Matchmaking
                </span>
                <div className="text-[var(--color-text-primary)] font-sans font-medium text-sm inline-flex items-center gap-1.5">
                  <Users size={13} style={{ color: accentColor }} /> Friendly Match // 7v7
                </div>
                <p className="text-[var(--color-text-secondary)] text-[11px] font-sans leading-relaxed">
                  2 open player slots for tonight&apos;s match. Instant pitch reservation.
                </p>
              </div>
              <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[9.5px]">
                <span style={{ color: accentColor }}>INSTANT RESERVE</span>
                <span className="text-[var(--color-text-muted)]">CLEAR • 20°C</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-[9.5px] text-[var(--color-text-muted)]">
            <span>VERIFIED ARENA</span>
            <span style={{ color: accentColor }}>BOOK MATCH</span>
          </div>
        </div>
      );

    case 'cosmoverse':
      return (
        <div className="w-full p-4 md:p-5 flex flex-col gap-4 font-mono text-xs select-none">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
            <span className="text-[var(--color-text-primary)] tracking-[0.14em] uppercase text-[10.5px] inline-flex items-center gap-2">
              <Orbit size={12} style={{ color: accentColor }} /> CosmoVerse // Observatory
            </span>
            <span className="text-[9.5px] uppercase tracking-[0.16em]" style={{ color: accentColor }}>
              Spectroscopy
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-[#0d0b14] border border-white/[0.09] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[var(--color-text-primary)] font-sans font-medium text-sm inline-flex items-center gap-1.5">
                  <Globe2 size={13} style={{ color: accentColor }} /> Kepler-452b
                </span>
                <span className="text-[9.5px]" style={{ color: accentColor }}>EXOPLANET</span>
              </div>
              <p className="text-[var(--color-text-secondary)] text-[11px] font-sans leading-relaxed">
                Habitable zone super-Earth orbiting a G2V class solar analog.
              </p>
              <div className="space-y-1 text-[10px] pt-2 border-t border-white/[0.06]">
                <div className="flex justify-between">
                  <span className="text-[var(--color-text-muted)]">Distance</span>
                  <span className="text-[var(--color-text-primary)]">1,402 ly</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--color-text-muted)]">Orbital Period</span>
                  <span className="text-[var(--color-text-primary)]">384.8 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--color-text-muted)]">Atmosphere</span>
                  <span style={{ color: accentColor }}>N₂ / H₂O Traces</span>
                </div>
              </div>
            </div>

            <div className="bg-[#0d0b14] border border-white/[0.09] p-4 flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <span className="text-[var(--color-text-muted)] text-[9.5px] uppercase tracking-[0.16em] block">
                  Celestial Telemetry
                </span>
                <div className="text-[var(--color-text-primary)] font-sans font-medium text-sm inline-flex items-center gap-1.5">
                  <Compass size={13} style={{ color: accentColor }} /> Cygnus Constellation
                </div>
                <p className="text-[var(--color-text-secondary)] text-[11px] font-sans leading-relaxed">
                  Interactive planetary visualization with orbital trajectory calculations.
                </p>
              </div>
              <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[9.5px]">
                <span style={{ color: accentColor }}>3D ORBIT VIEW</span>
                <span className="text-[var(--color-text-muted)]">60 FPS</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-[9.5px] text-[var(--color-text-muted)]">
            <span>RA 19h 44m // DEC +44° 16′</span>
            <span style={{ color: accentColor }}>EXPLORE</span>
          </div>
        </div>
      );

    default:
      return null;
  }
}
