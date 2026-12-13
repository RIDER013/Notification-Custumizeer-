/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Bell,
  Smartphone,
  Palette,
  Sparkles,
  Layers,
  Settings,
  Shield,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
  Play,
  Copy,
  Check,
  ChevronRight,
  Code,
  Zap,
  Sliders,
  Eye,
  Lock,
  ExternalLink,
  MessageSquare,
  Mail,
  Car,
  ShieldAlert,
  Info
} from 'lucide-react';

export interface NotificationPreset {
  id: string;
  name: string;
  description: string;
  bgColor: string;
  bgOpacity: number;
  cornerRadius: number;
  borderStyle: 'none' | 'solid' | 'glow' | 'dashed';
  borderColor: string;
  textColor: string;
  iconSize: number;
  cardWidth: 'compact' | 'standard' | 'full';
  layoutStyle: 'compact' | 'standard' | 'banner';
}

const PRESETS: NotificationPreset[] = [
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean monochrome cards with subtle hairline borders.',
    bgColor: '#12141a',
    bgOpacity: 95,
    cornerRadius: 12,
    borderStyle: 'solid',
    borderColor: '#262b36',
    textColor: '#f8fafc',
    iconSize: 36,
    cardWidth: 'standard',
    layoutStyle: 'standard'
  },
  {
    id: 'glass',
    name: 'Glass',
    description: 'Frosted translucency with backdrop blur and soft rim lighting.',
    bgColor: '#0f172a',
    bgOpacity: 75,
    cornerRadius: 20,
    borderStyle: 'solid',
    borderColor: 'rgba(0, 242, 254, 0.3)',
    textColor: '#ffffff',
    iconSize: 40,
    cardWidth: 'standard',
    layoutStyle: 'standard'
  },
  {
    id: 'neon',
    name: 'Neon',
    description: 'Electric cyan glow with high-contrast obsidian dark backing.',
    bgColor: '#0a0d14',
    bgOpacity: 95,
    cornerRadius: 16,
    borderStyle: 'glow',
    borderColor: '#00f2fe',
    textColor: '#00f2fe',
    iconSize: 42,
    cardWidth: 'standard',
    layoutStyle: 'banner'
  },
  {
    id: 'gradient',
    name: 'Gradient',
    description: 'Rich blue-to-cyan subtle accent gradients for modern aesthetics.',
    bgColor: '#0d1322',
    bgOpacity: 90,
    cornerRadius: 18,
    borderStyle: 'solid',
    borderColor: '#3b82f6',
    textColor: '#f1f5f9',
    iconSize: 38,
    cardWidth: 'standard',
    layoutStyle: 'standard'
  },
  {
    id: 'premium',
    name: 'Premium Dark',
    description: 'Deep matte black finish with refined proportions and crisp typography.',
    bgColor: '#07080a',
    bgOpacity: 98,
    cornerRadius: 24,
    borderStyle: 'glow',
    borderColor: '#2563eb',
    textColor: '#ffffff',
    iconSize: 40,
    cardWidth: 'full',
    layoutStyle: 'standard'
  }
];

const ANIMATION_STYLES = [
  { id: 'slide-down', name: 'Slide Down', desc: 'Smooth vertical descent from status bar' },
  { id: 'slide-left', name: 'Slide From Left', desc: 'Dynamic horizontal slide from left edge' },
  { id: 'slide-right', name: 'Slide From Right', desc: 'Swift entry from right screen boundary' },
  { id: 'fade-in', name: 'Fade In', desc: 'Subtle opacity transition without movement' },
  { id: 'scale-in', name: 'Scale In', desc: 'Expands smoothly from center point' },
  { id: 'smooth-pop', name: 'Smooth Pop', desc: 'Bouncy spring physics entry for high engagement' },
  { id: 'blur-reveal', name: 'Blur Reveal', desc: 'Focus transition from gaussian blur to crisp detail' }
];

const SAMPLE_NOTIFICATIONS = [
  {
    id: 'whatsapp',
    app: 'WhatsApp',
    iconType: 'chat',
    iconBg: 'bg-emerald-600',
    title: 'Alex Vance',
    message: 'Are we still meeting at the RIDER studio for the build review?',
    time: 'Just now'
  },
  {
    id: 'gmail',
    app: 'Gmail',
    iconType: 'mail',
    iconBg: 'bg-red-600',
    title: 'Google Cloud Platform',
    message: 'Your Cloud Run deployment has successfully completed.',
    time: '2m ago'
  },
  {
    id: 'uber',
    app: 'Uber',
    iconType: 'car',
    iconBg: 'bg-black text-white',
    title: 'Driver Arriving',
    message: 'Yamaha electric scooter arriving in 2 minutes at Sector 4.',
    time: '5m ago'
  },
  {
    id: 'security',
    app: 'Security',
    iconType: 'shield',
    iconBg: 'bg-blue-600',
    title: 'System Access',
    message: 'NotificationListenerService active with custom overlay enabled.',
    time: '10m ago'
  }
];

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<'preview' | 'appearance' | 'animations' | 'integration'>('preview');

  // Appearance State
  const [selectedPresetId, setSelectedPresetId] = useState('glass');
  const [bgColor, setBgColor] = useState('#0f172a');
  const [bgOpacity, setBgOpacity] = useState(85);
  const [cornerRadius, setCornerRadius] = useState(20);
  const [borderStyle, setBorderStyle] = useState<'none' | 'solid' | 'glow' | 'dashed'>('solid');
  const [borderColor, setBorderColor] = useState('#00f2fe');
  const [textColor, setTextColor] = useState('#ffffff');
  const [iconSize, setIconSize] = useState(40);
  const [cardWidth, setCardWidth] = useState<'compact' | 'standard' | 'full'>('standard');
  const [layoutStyle, setLayoutStyle] = useState<'compact' | 'standard' | 'banner'>('standard');

  // Animation State
  const [animationType, setAnimationType] = useState('slide-down');
  const [animationSpeed, setAnimationSpeed] = useState(0.35);

  // Preview State
  const [selectedSample, setSelectedSample] = useState(SAMPLE_NOTIFICATIONS[0]);
  const [customTitle, setCustomTitle] = useState(selectedSample.title);
  const [customMessage, setCustomMessage] = useState(selectedSample.message);
  const [animTriggerKey, setAnimTriggerKey] = useState(0);

  // Permissions & Integration State
  const [notificationAccessGranted, setNotificationAccessGranted] = useState(false);
  const [overlayPermissionGranted, setOverlayPermissionGranted] = useState(false);
  const [customNotificationEnabled, setCustomNotificationEnabled] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);

  // Apply Preset
  const applyPreset = (preset: NotificationPreset) => {
    setSelectedPresetId(preset.id);
    setBgColor(preset.bgColor);
    setBgOpacity(preset.bgOpacity);
    setCornerRadius(preset.cornerRadius);
    setBorderStyle(preset.borderStyle);
    setBorderColor(preset.borderColor);
    setTextColor(preset.textColor);
    setIconSize(preset.iconSize);
    setCardWidth(preset.cardWidth);
    setLayoutStyle(preset.layoutStyle);
  };

  const handleResetDefaults = () => {
    const defaultPreset = PRESETS[1]; // Glass
    applyPreset(defaultPreset);
    setAnimationType('slide-down');
    setAnimationSpeed(0.35);
  };

  const triggerAnimation = () => {
    setAnimTriggerKey((prev) => prev + 1);
  };

  // Sync custom title/message when sample changes
  useEffect(() => {
    setCustomTitle(selectedSample.title);
    setCustomMessage(selectedSample.message);
    triggerAnimation();
  }, [selectedSample]);

  // Copy Kotlin code helper
  const kotlinCodeSample = `package com.rider.notifications.service

import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import android.view.WindowManager
import android.view.LayoutInflater
import com.rider.notifications.R

class RiderNotificationListenerService : NotificationListenerService() {

    private lateinit var overlayManager: RiderOverlayManager

    override fun onCreate() {
        super.onCreate()
        overlayManager = RiderOverlayManager(applicationContext)
    }

    override fun onNotificationPosted(sbn: StatusBarNotification?) {
        super.onNotificationPosted(sbn)
        if (sbn == null) return

        val extras = sbn.notification.extras
        val title = extras.getCharSequence("android.title")?.toString() ?: "New Notification"
        val text = extras.getCharSequence("android.text")?.toString() ?: ""
        val packageName = sbn.packageName

        // Render custom RIDER appearance and entrance animation
        if (overlayManager.isCustomNotificationEnabled()) {
            overlayManager.showCustomNotification(
                title = title,
                message = text,
                packageName = packageName,
                animationStyle = "${animationType}",
                speed = ${animationSpeed}f,
                appearance = getCustomAppearanceConfig()
            )
        }
    }

    private fun getCustomAppearanceConfig(): NotificationConfig {
        return NotificationConfig(
            bgColor = "${bgColor}",
            opacity = ${bgOpacity},
            cornerRadius = ${cornerRadius},
            borderStyle = "${borderStyle}",
            borderColor = "${borderColor}",
            textColor = "${textColor}",
            layoutStyle = "${layoutStyle}"
        )
    }
}`;

  return (
    <div className="min-h-screen bg-[#07090e] text-[#f1f5f9] flex flex-col selection:bg-[#00f2fe]/30 selection:text-[#00f2fe]">
      {/* Top Bar Contract */}
      <header className="sticky top-0 z-40 flex items-center justify-between gap-8 px-6 py-4 bg-[#07090e]/90 backdrop-blur-md border-b border-[#1e2330]">
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00f2fe] to-[#3b82f6] flex items-center justify-center text-[#07090e] font-black shadow-lg shadow-[#00f2fe]/20">
            <Zap className="w-5 h-5 fill-current" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-white whitespace-nowrap">
              RIDER <span className="text-[#00f2fe] font-mono text-xs ml-1 px-1.5 py-0.5 rounded bg-[#00f2fe]/10">STUDIO</span>
            </h1>
            <p className="text-[11px] text-slate-400 hidden sm:block">Android Notification Look & Animation Customizer</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-2 text-xs font-medium">
          <button
            onClick={() => setActiveTab('preview')}
            className={`px-3.5 py-2 rounded-lg transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'preview'
                ? 'bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/30 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Eye className="w-4 h-4" /> Live Preview
          </button>
          <button
            onClick={() => setActiveTab('appearance')}
            className={`px-3.5 py-2 rounded-lg transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'appearance'
                ? 'bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/30 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Palette className="w-4 h-4" /> Appearance
          </button>
          <button
            onClick={() => setActiveTab('animations')}
            className={`px-3.5 py-2 rounded-lg transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'animations'
                ? 'bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/30 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Sparkles className="w-4 h-4" /> Animations
          </button>
          <button
            onClick={() => setActiveTab('integration')}
            className={`px-3.5 py-2 rounded-lg transition-all flex items-center gap-2 whitespace-nowrap ${
              activeTab === 'integration'
                ? 'bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/30 shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Shield className="w-4 h-4" /> Kotlin & Permissions
          </button>
        </nav>

        {/* Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleResetDefaults}
            className="px-3.5 py-2 text-xs font-medium text-slate-300 bg-slate-900 border border-slate-800 rounded-lg hover:bg-slate-800 hover:text-white transition-colors flex items-center gap-1.5"
            title="Reset all settings to default"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
          <button
            onClick={() => setActiveTab('integration')}
            className="px-4 py-2 text-xs font-semibold text-[#07090e] bg-gradient-to-r from-[#00f2fe] to-[#3b82f6] rounded-lg hover:opacity-95 transition-opacity shadow-lg shadow-[#00f2fe]/20 whitespace-nowrap flex items-center gap-1.5"
          >
            <Code className="w-3.5 h-3.5" /> Kotlin Export
          </button>
        </div>
      </header>

      {/* Mobile Tab Bar */}
      <div className="md:hidden flex items-center justify-around bg-[#0b0f17] border-b border-[#1e2330] py-2 px-3 sticky top-[65px] z-30">
        <button
          onClick={() => setActiveTab('preview')}
          className={`flex flex-col items-center gap-1 text-[11px] font-medium transition-colors ${
            activeTab === 'preview' ? 'text-[#00f2fe]' : 'text-slate-400'
          }`}
        >
          <Eye className="w-5 h-5" /> Preview
        </button>
        <button
          onClick={() => setActiveTab('appearance')}
          className={`flex flex-col items-center gap-1 text-[11px] font-medium transition-colors ${
            activeTab === 'appearance' ? 'text-[#00f2fe]' : 'text-slate-400'
          }`}
        >
          <Palette className="w-5 h-5" /> Style
        </button>
        <button
          onClick={() => setActiveTab('animations')}
          className={`flex flex-col items-center gap-1 text-[11px] font-medium transition-colors ${
            activeTab === 'animations' ? 'text-[#00f2fe]' : 'text-slate-400'
          }`}
        >
          <Sparkles className="w-5 h-5" /> Anim
        </button>
        <button
          onClick={() => setActiveTab('integration')}
          className={`flex flex-col items-center gap-1 text-[11px] font-medium transition-colors ${
            activeTab === 'integration' ? 'text-[#00f2fe]' : 'text-slate-400'
          }`}
        >
          <Shield className="w-5 h-5" /> Android
        </button>
      </div>

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Interactive Phone Simulator (Always visible or primary focus on preview tab) */}
        <div className={`lg:col-span-5 flex flex-col items-center ${activeTab !== 'preview' && 'hidden lg:flex'}`}>
          <div className="w-full max-w-sm bg-[#0b0e14] border-2 border-[#222a3d] rounded-[36px] p-4 shadow-2xl relative overflow-hidden rider-glow-blue">
            {/* Phone Speaker Notch / Status Bar */}
            <div className="w-full flex items-center justify-between text-xs text-slate-400 px-4 py-2 mb-2 font-mono">
              <span>9:41</span>
              <div className="w-20 h-4 bg-[#141a26] rounded-full mx-auto flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-black/60"></div>
              </div>
              <div className="flex items-center gap-1.5 text-[10px]">
                <span>5G</span>
                <div className="w-4 h-2.5 border border-slate-400 rounded-sm p-0.5 flex items-center">
                  <div className="w-full h-full bg-[#00f2fe]"></div>
                </div>
              </div>
            </div>

            {/* Screen Wallpaper / App Background */}
            <div className="relative w-full h-[540px] bg-gradient-to-b from-[#090d16] via-[#0f172a] to-[#04060a] rounded-[24px] p-4 flex flex-col justify-between overflow-hidden border border-[#1b2333]">
              
              {/* Wallpaper Ambient Grid */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293d15_1px,transparent_1px),linear-gradient(to_bottom,#1f293d15_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

              {/* Top Status & Controls inside phone */}
              <div className="relative z-10 flex items-center justify-between bg-black/40 backdrop-blur-md px-3 py-2 rounded-xl border border-white/5">
                <span className="text-xs font-semibold text-white">Live Simulator</span>
                <button
                  onClick={triggerAnimation}
                  className="px-2.5 py-1 bg-[#00f2fe]/20 hover:bg-[#00f2fe]/30 text-[#00f2fe] text-[11px] font-medium rounded-lg transition-colors flex items-center gap-1"
                >
                  <Play className="w-3 h-3 fill-current" /> Replay
                </button>
              </div>

              {/* NOTIFICATION PREVIEW AREA */}
              <div className="relative z-20 my-auto w-full flex flex-col items-center">
                {/* Notification Card */}
                <div
                  key={animTriggerKey}
                  style={{
                    backgroundColor: hexToRgba(bgColor, bgOpacity / 100),
                    borderRadius: `${cornerRadius}px`,
                    width: cardWidth === 'compact' ? '85%' : cardWidth === 'full' ? '100%' : '92%',
                    border: borderStyle === 'none' ? 'none' : borderStyle === 'glow' ? `2px solid ${borderColor}` : borderStyle === 'dashed' ? `2px dashed ${borderColor}` : `1px solid ${borderColor}`,
                    boxShadow: borderStyle === 'glow' ? `0 0 25px ${borderColor}40, inset 0 0 10px ${borderColor}20` : '0 12px 32px rgba(0,0,0,0.4)',
                    ['--anim-speed' as any]: `${animationSpeed}s`
                  }}
                  className={`p-3.5 transition-all duration-300 rider-glass anim-${animationType}`}
                >
                  {layoutStyle === 'banner' && (
                    <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-2"></div>
                  )}

                  <div className="flex items-start gap-3">
                    {/* App Icon */}
                    <div
                      style={{ width: `${iconSize}px`, height: `${iconSize}px`, minWidth: `${iconSize}px` }}
                      className={`${selectedSample.iconBg} rounded-xl flex items-center justify-center text-white shadow-md shrink-0`}
                    >
                      {selectedSample.iconType === 'chat' && <MessageSquare className="w-5 h-5" />}
                      {selectedSample.iconType === 'mail' && <Mail className="w-5 h-5" />}
                      {selectedSample.iconType === 'car' && <Car className="w-5 h-5" />}
                      {selectedSample.iconType === 'shield' && <ShieldAlert className="w-5 h-5" />}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span style={{ color: textColor }} className="text-xs font-bold opacity-90 truncate">
                          {selectedSample.app} · <span className="font-normal opacity-75">{selectedSample.time}</span>
                        </span>
                        <div className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] animate-pulse"></div>
                      </div>
                      <h4 style={{ color: textColor }} className="text-xs font-semibold truncate mb-0.5">
                        {customTitle}
                      </h4>
                      <p style={{ color: textColor }} className="text-[11px] opacity-80 line-clamp-2 leading-relaxed">
                        {customMessage}
                      </p>
                    </div>
                  </div>

                  {layoutStyle === 'standard' && (
                    <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-end gap-2 text-[10px]" style={{ color: textColor }}>
                      <span className="opacity-60 hover:opacity-100 cursor-pointer">Dismiss</span>
                      <span className="opacity-30">·</span>
                      <span className="font-semibold text-[#00f2fe] cursor-pointer">Reply</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Phone Bottom Home Indicator */}
              <div className="relative z-10 w-32 h-1 bg-white/30 rounded-full mx-auto mt-auto"></div>
            </div>
          </div>

          {/* Quick Trigger Buttons */}
          <div className="w-full max-w-sm mt-4 grid grid-cols-4 gap-2">
            {SAMPLE_NOTIFICATIONS.map((sample) => (
              <button
                key={sample.id}
                onClick={() => setSelectedSample(sample)}
                className={`py-2 px-1 text-[11px] font-medium rounded-xl border transition-all truncate flex flex-col items-center gap-1 ${
                  selectedSample.id === sample.id
                    ? 'bg-[#00f2fe]/10 text-[#00f2fe] border-[#00f2fe]/40 shadow-sm'
                    : 'bg-[#0f141f] text-slate-400 border-[#1e2638] hover:bg-[#161d2d] hover:text-white'
                }`}
              >
                <span className="truncate w-full text-center">{sample.app}</span>
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Configuration Tabs & Customizers */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* TAB 1: LIVE PREVIEW & SAMPLE CUSTOMIZER */}
          {(activeTab === 'preview' || activeTab === 'appearance') && (
            <section className="bg-[#0b0e14] border border-[#1e2638] rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#1e2638]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#00f2fe]/10 flex items-center justify-center text-[#00f2fe]">
                    <Eye className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white">Live Notification Content</h2>
                    <p className="text-xs text-slate-400">Customize notification text for preview testing</p>
                  </div>
                </div>
                <button
                  onClick={triggerAnimation}
                  className="px-3 py-1.5 bg-[#00f2fe] hover:bg-[#00f2fe]/90 text-[#07090e] text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 shadow-md shadow-[#00f2fe]/20"
                >
                  <Play className="w-3.5 h-3.5 fill-current" /> Preview Animation
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Notification Title</label>
                  <input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#07090e] border border-[#222c42] rounded-xl text-xs text-white focus:outline-none focus:border-[#00f2fe] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Notification Message</label>
                  <input
                    type="text"
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#07090e] border border-[#222c42] rounded-xl text-xs text-white focus:outline-none focus:border-[#00f2fe] transition-colors"
                  />
                </div>
              </div>
            </section>
          )}

          {/* TAB 2: APPEARANCE CUSTOMIZER */}
          {(activeTab === 'appearance' || activeTab === 'preview') && (
            <section className="bg-[#0b0e14] border border-[#1e2638] rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#1e2638]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#3b82f6]/10 flex items-center justify-center text-[#3b82f6]">
                    <Palette className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white">Notification Appearance Customization</h2>
                    <p className="text-xs text-slate-400">Presets, colors, opacity, radius, borders, and layouts</p>
                  </div>
                </div>
              </div>

              {/* Built-in Styles Presets */}
              <div className="mb-6">
                <label className="block text-xs font-semibold text-slate-300 mb-2.5">Built-In Visual Styles</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                  {PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => applyPreset(preset)}
                      className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                        selectedPresetId === preset.id
                          ? 'bg-[#00f2fe]/10 border-[#00f2fe] text-white shadow-sm ring-1 ring-[#00f2fe]/30'
                          : 'bg-[#07090e] border-[#1e2638] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                      }`}
                    >
                      <span className="text-xs font-bold text-white mb-1">{preset.name}</span>
                      <span className="text-[10px] text-slate-400 line-clamp-2">{preset.description}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Fine-grained Customization Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-[#1e2638]">
                
                {/* Background Color & Opacity */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">Card Background Color</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={bgColor}
                      onChange={(e) => {
                        setBgColor(e.target.value);
                        setSelectedPresetId('custom');
                      }}
                      className="w-10 h-10 rounded-xl bg-transparent border border-[#222c42] cursor-pointer"
                    />
                    <input
                      type="text"
                      value={bgColor}
                      onChange={(e) => {
                        setBgColor(e.target.value);
                        setSelectedPresetId('custom');
                      }}
                      className="flex-1 px-3 py-2 bg-[#07090e] border border-[#222c42] rounded-xl text-xs font-mono text-white"
                    />
                  </div>
                </div>

                {/* Transparency Slider */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-medium text-slate-300">Card Opacity</label>
                    <span className="text-xs font-mono text-[#00f2fe]">{bgOpacity}%</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    value={bgOpacity}
                    onChange={(e) => {
                      setBgOpacity(Number(e.target.value));
                      setSelectedPresetId('custom');
                    }}
                    className="w-full accent-[#00f2fe] cursor-pointer"
                  />
                </div>

                {/* Corner Roundness */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-medium text-slate-300">Corner Roundness</label>
                    <span className="text-xs font-mono text-[#00f2fe]">{cornerRadius}px</span>
                  </div>
                  <input
                    type="range"
                    min="4"
                    max="36"
                    value={cornerRadius}
                    onChange={(e) => {
                      setCornerRadius(Number(e.target.value));
                      setSelectedPresetId('custom');
                    }}
                    className="w-full accent-[#00f2fe] cursor-pointer"
                  />
                </div>

                {/* Icon Size */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-medium text-slate-300">App Icon Size</label>
                    <span className="text-xs font-mono text-[#00f2fe]">{iconSize}px</span>
                  </div>
                  <input
                    type="range"
                    min="24"
                    max="56"
                    value={iconSize}
                    onChange={(e) => {
                      setIconSize(Number(e.target.value));
                      setSelectedPresetId('custom');
                    }}
                    className="w-full accent-[#00f2fe] cursor-pointer"
                  />
                </div>

                {/* Border Style */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">Border Style</label>
                  <div className="grid grid-cols-4 gap-2">
                    {(['none', 'solid', 'glow', 'dashed'] as const).map((style) => (
                      <button
                        key={style}
                        onClick={() => {
                          setBorderStyle(style);
                          setSelectedPresetId('custom');
                        }}
                        className={`py-2 text-xs font-medium rounded-xl border transition-colors capitalize ${
                          borderStyle === style
                            ? 'bg-[#00f2fe]/10 text-[#00f2fe] border-[#00f2fe]'
                            : 'bg-[#07090e] text-slate-400 border-[#222c42] hover:text-white'
                        }`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Border Color */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">Border Color</label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={borderColor.startsWith('#') ? borderColor : '#00f2fe'}
                      onChange={(e) => {
                        setBorderColor(e.target.value);
                        setSelectedPresetId('custom');
                      }}
                      className="w-10 h-10 rounded-xl bg-transparent border border-[#222c42] cursor-pointer"
                    />
                    <input
                      type="text"
                      value={borderColor}
                      onChange={(e) => {
                        setBorderColor(e.target.value);
                        setSelectedPresetId('custom');
                      }}
                      className="flex-1 px-3 py-2 bg-[#07090e] border border-[#222c42] rounded-xl text-xs font-mono text-white"
                    />
                  </div>
                </div>

                {/* Card Layout Style */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">Notification Layout Style</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['compact', 'standard', 'banner'] as const).map((layout) => (
                      <button
                        key={layout}
                        onClick={() => {
                          setLayoutStyle(layout);
                          setSelectedPresetId('custom');
                        }}
                        className={`py-2 text-xs font-medium rounded-xl border transition-colors capitalize ${
                          layoutStyle === layout
                            ? 'bg-[#00f2fe]/10 text-[#00f2fe] border-[#00f2fe]'
                            : 'bg-[#07090e] text-slate-400 border-[#222c42] hover:text-white'
                        }`}
                      >
                        {layout}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Card Width */}
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">Card Width & Spacing</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['compact', 'standard', 'full'] as const).map((width) => (
                      <button
                        key={width}
                        onClick={() => {
                          setCardWidth(width);
                          setSelectedPresetId('custom');
                        }}
                        className={`py-2 text-xs font-medium rounded-xl border transition-colors capitalize ${
                          cardWidth === width
                            ? 'bg-[#00f2fe]/10 text-[#00f2fe] border-[#00f2fe]'
                            : 'bg-[#07090e] text-slate-400 border-[#222c42] hover:text-white'
                        }`}
                      >
                        {width}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </section>
          )}

          {/* TAB 3: ENTRANCE ANIMATIONS */}
          {(activeTab === 'animations' || activeTab === 'preview') && (
            <section className="bg-[#0b0e14] border border-[#1e2638] rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#1e2638]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white">Notification Entrance Animations</h2>
                    <p className="text-xs text-slate-400">Select entrance motion and adjust animation speed</p>
                  </div>
                </div>
                <button
                  onClick={triggerAnimation}
                  className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 shadow-md shadow-purple-600/20"
                >
                  <Play className="w-3.5 h-3.5 fill-current" /> Test Animation
                </button>
              </div>

              {/* Speed Slider */}
              <div className="mb-6 p-4 bg-[#07090e] border border-[#1e2638] rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-medium text-slate-300">Animation Speed (Duration)</label>
                  <span className="text-xs font-mono text-purple-400">{animationSpeed}s</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.5"
                  step="0.05"
                  value={animationSpeed}
                  onChange={(e) => setAnimationSpeed(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>Fast (0.1s)</span>
                  <span>Normal (0.35s)</span>
                  <span>Cinematic (1.5s)</span>
                </div>
              </div>

              {/* Animation Styles Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ANIMATION_STYLES.map((anim) => (
                  <button
                    key={anim.id}
                    onClick={() => {
                      setAnimationType(anim.id);
                      triggerAnimation();
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all flex items-start justify-between gap-3 ${
                      animationType === anim.id
                        ? 'bg-purple-500/10 border-purple-500 text-white shadow-sm ring-1 ring-purple-500/30'
                        : 'bg-[#07090e] border-[#1e2638] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div>
                      <span className="text-xs font-bold text-white block mb-1">{anim.name}</span>
                      <span className="text-[11px] text-slate-400">{anim.desc}</span>
                    </div>
                    {animationType === anim.id && (
                      <div className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* TAB 4: ANDROID KOTLIN INTEGRATION & PERMISSIONS */}
          {activeTab === 'integration' && (
            <section className="bg-[#0b0e14] border border-[#1e2638] rounded-2xl p-6 shadow-xl space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-[#1e2638]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#00f2fe]/10 flex items-center justify-center text-[#00f2fe]">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white">Android Permissions & Integration Guide</h2>
                    <p className="text-xs text-slate-400">Native NotificationListenerService and Overlay configuration</p>
                  </div>
                </div>
              </div>

              {/* Permission Toggles / Status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Notification Access */}
                <div className="p-4 bg-[#07090e] border border-[#1e2638] rounded-xl flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-white">Notification Access</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${notificationAccessGranted ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                        {notificationAccessGranted ? 'Granted' : 'Required'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Required by Android NotificationListenerService to intercept incoming notifications and apply custom presentation.
                    </p>
                  </div>
                  <button
                    onClick={() => setNotificationAccessGranted(!notificationAccessGranted)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      notificationAccessGranted
                        ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        : 'bg-[#00f2fe] text-[#07090e] hover:bg-[#00f2fe]/90 shadow-md shadow-[#00f2fe]/20'
                    }`}
                  >
                    {notificationAccessGranted ? 'Revoke' : 'Grant Access'}
                  </button>
                </div>

                {/* Display Over Other Apps */}
                <div className="p-4 bg-[#07090e] border border-[#1e2638] rounded-xl flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-white">Display Over Apps</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${overlayPermissionGranted ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                        {overlayPermissionGranted ? 'Granted' : 'Required'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      SYSTEM_ALERT_WINDOW permission required to render custom notification cards over active apps.
                    </p>
                  </div>
                  <button
                    onClick={() => setOverlayPermissionGranted(!overlayPermissionGranted)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      overlayPermissionGranted
                        ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        : 'bg-[#00f2fe] text-[#07090e] hover:bg-[#00f2fe]/90 shadow-md shadow-[#00f2fe]/20'
                    }`}
                  >
                    {overlayPermissionGranted ? 'Revoke' : 'Grant Overlay'}
                  </button>
                </div>

              </div>

              {/* Master Custom Notification Toggle */}
              <div className="p-4 bg-gradient-to-r from-[#00f2fe]/10 via-[#3b82f6]/10 to-transparent border border-[#00f2fe]/30 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#00f2fe]/20 flex items-center justify-center text-[#00f2fe]">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white">Custom Notification Presentation Engine</h3>
                    <p className="text-[11px] text-slate-300">Enable or disable custom notification overlays globally</p>
                  </div>
                </div>
                <button
                  onClick={() => setCustomNotificationEnabled(!customNotificationEnabled)}
                  className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
                    customNotificationEnabled ? 'bg-[#00f2fe]' : 'bg-slate-800'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-[#07090e] transition-transform ${
                    customNotificationEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`}></div>
                </button>
              </div>

              {/* Important Android Limitation Notice */}
              <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-amber-200/90 flex gap-3">
                <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="font-semibold text-amber-300 block mb-1">Android Architecture Limitation Note</strong>
                  Android does not allow ordinary third-party applications to replace or redesign the entire system notification shade or universally change the original notification cards of other apps. RIDER renders custom notification presentations and entrance animations via secure overlays where permitted, keeping original system notifications safely accessible.
                </div>
              </div>

              {/* Kotlin Code Export */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-slate-300">Generated Kotlin Implementation Code</label>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(kotlinCodeSample);
                      setCopiedCode(true);
                      setTimeout(() => setCopiedCode(false), 2000);
                    }}
                    className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedCode ? 'Copied to Clipboard' : 'Copy Kotlin Code'}
                  </button>
                </div>
                <pre className="p-4 bg-[#07090e] border border-[#1e2638] rounded-xl text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed max-h-72">
                  {kotlinCodeSample}
                </pre>
              </div>

            </section>
          )}

        </div>

      </main>

      {/* Footer */}
      <footer className="py-6 border-t border-[#1e2330] text-center text-xs text-slate-500">
        RIDER Notification Customizer Studio · Built with Android Kotlin APIs & React
      </footer>
    </div>
  );
}

// Helper to convert hex color & opacity to rgba
function hexToRgba(hex: string, alpha: number): string {
  let c = hex.replace('#', '');
  if (c.length === 3) {
    c = c.split('').map(char => char + char).join('');
  }
  const num = parseInt(c, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
