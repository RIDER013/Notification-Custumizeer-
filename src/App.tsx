/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Bell,
  Palette,
  Sparkles,
  Shield,
  Play,
  Copy,
  Check,
  ChevronDown,
  Zap,
  X,
  Smartphone
} from 'lucide-react';

const ANIMATION_LIST = [
  { id: 'anim-cyber-neon', name: 'Cyber Neon Pulse' },
  { id: 'anim-glass-morph', name: 'Liquid Glass Morph' },
  { id: 'anim-particle-burst', name: 'Particle Burst Slide' },
  { id: 'anim-hologram-flip', name: '3D Hologram Flip' },
  { id: 'anim-electric-shock', name: 'Electric Shockwave' }
];

export default function App() {
  const [isAppsDropdownOpen, setIsAppsDropdownOpen] = useState(false);

  // Card Style State
  const [bgColor, setBgColor] = useState('#151221');
  const [bgOpacity, setBgOpacity] = useState(90);
  const [cornerRadius, setCornerRadius] = useState(20);
  const [borderStyle, setBorderStyle] = useState<'none' | 'solid' | 'glow' | 'dashed'>('glow');
  const borderColor = '#c084fc';
  const textColor = '#f3e8ff';

  const [animationClass, setAnimationClass] = useState('anim-cyber-neon');

  const [isDropping, setIsDropping] = useState(false);
  const [dropKey, setDropKey] = useState(0);

  // First-time Startup Permission Modal
  const [showStartupPermissionModal, setShowStartupPermissionModal] = useState(true);
  const [notificationAccessGranted, setNotificationAccessGranted] = useState(false);
  const [overlayPermissionGranted, setOverlayPermissionGranted] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const triggerTopDrop = () => {
    setIsDropping(false);
    setTimeout(() => {
      setDropKey(prev => prev + 1);
      setIsDropping(true);
    }, 50);
  };

  useEffect(() => {
    triggerTopDrop();
  }, []);

  const kotlinCode = `package com.rider.notifications.service

import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification

class RiderNotificationListenerService : NotificationListenerService() {
    override fun onNotificationPosted(sbn: StatusBarNotification?) {
        super.onNotificationPosted(sbn)
        val packageName = sbn?.packageName ?: return
        val title = sbn.notification.extras?.getCharSequence("android.title")?.toString() ?: ""
        val text = sbn.notification.extras?.getCharSequence("android.text")?.toString() ?: ""
        
        // RIDER Custom Animation Engine: ${animationClass}
        // Background: ${bgColor}, Opacity: ${bgOpacity}%, Radius: ${cornerRadius}px
    }
}`;

  return (
    <div className="min-h-screen bg-[#0e0c14] text-[#f3e8ff] flex flex-col selection:bg-purple-500/30 selection:text-purple-300">
      
      {/* Top Ribbon: Only Installed Apps Dropdown on Top Right (Empty for now) */}
      <header className="sticky top-0 z-40 flex items-center justify-end gap-4 px-6 py-4 bg-[#0e0c14]/90 backdrop-blur-md border-b border-[#231e36]">
        <div className="relative">
          <button
            onClick={() => setIsAppsDropdownOpen(!isAppsDropdownOpen)}
            className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-violet-500/20 border border-purple-500/40 rounded-xl text-xs font-semibold text-white flex items-center gap-2 hover:bg-purple-500/30 transition-all shadow-md shadow-purple-900/20"
          >
            <Smartphone className="w-4 h-4 text-purple-400" />
            <span>Installed Apps</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isAppsDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {isAppsDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-[#151221] border border-[#2a2442] rounded-2xl shadow-2xl py-3 px-4 z-50 text-center">
              <p className="text-xs text-slate-400 py-2">
                No apps connected yet. Ready for your app integration.
              </p>
            </div>
          )}
        </div>
      </header>

      {/* FIRST-TIME STARTUP PERMISSION MODAL */}
      {showStartupPermissionModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#151221] border border-purple-500/30 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 mx-auto flex items-center justify-center shadow-lg shadow-purple-900/40">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Android Permissions Required</h3>
              <p className="text-xs text-slate-400">
                Rider Notification Customizer requires Notification Access and Overlay permissions to display customized cards and animations.
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-4 bg-[#0e0c14] border border-[#2a2442] rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block">Notification Access</span>
                  <span className="text-[11px] text-purple-300">NotificationListenerService</span>
                </div>
                <button
                  onClick={() => setNotificationAccessGranted(!notificationAccessGranted)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-colors ${
                    notificationAccessGranted ? 'bg-emerald-500/20 text-emerald-400' : 'bg-purple-500 text-white shadow-md shadow-purple-900/40'
                  }`}
                >
                  {notificationAccessGranted ? 'Granted' : 'Grant Access'}
                </button>
              </div>

              <div className="p-4 bg-[#0e0c14] border border-[#2a2442] rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block">Display Over Other Apps</span>
                  <span className="text-[11px] text-purple-300">SYSTEM_ALERT_WINDOW</span>
                </div>
                <button
                  onClick={() => setOverlayPermissionGranted(!overlayPermissionGranted)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-colors ${
                    overlayPermissionGranted ? 'bg-emerald-500/20 text-emerald-400' : 'bg-purple-500 text-white shadow-md shadow-purple-900/40'
                  }`}
                >
                  {overlayPermissionGranted ? 'Granted' : 'Grant Overlay'}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setShowStartupPermissionModal(false)}
                className="w-full py-3 bg-gradient-to-r from-purple-500 to-violet-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-purple-900/30 hover:opacity-95 transition-all"
              >
                Continue to App
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REAL TOP-DROP NOTIFICATION PREVIEW (Self-App Only) */}
      <div className="fixed top-4 left-0 right-0 z-50 pointer-events-none flex justify-center px-4">
        {isDropping && (
          <div
            key={dropKey}
            style={{
              backgroundColor: hexToRgba(bgColor, bgOpacity / 100),
              borderRadius: `${cornerRadius}px`,
              border: borderStyle === 'none' ? 'none' : borderStyle === 'glow' ? `2px solid ${borderColor}` : borderStyle === 'dashed' ? `2px dashed ${borderColor}` : `1px solid ${borderColor}`,
              boxShadow: borderStyle === 'glow' ? `0 0 35px ${borderColor}60, inset 0 0 15px ${borderColor}30` : '0 20px 50px rgba(0,0,0,0.7)'
            }}
            className={`pointer-events-auto w-full max-w-md p-4 rider-glass ${animationClass} cursor-pointer shadow-2xl`}
            onClick={() => setIsDropping(false)}
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white shadow-md shrink-0">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span style={{ color: textColor }} className="text-xs font-bold opacity-90 truncate">
                    RIDER Notification Customizer · <span className="font-normal opacity-70">Just now</span>
                  </span>
                  <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full font-mono">Heads-up</span>
                </div>
                <h4 style={{ color: textColor }} className="text-xs font-semibold truncate mb-0.5">
                  Style Test Preview
                </h4>
                <p style={{ color: textColor }} className="text-[11px] opacity-85 leading-relaxed">
                  Notification style preview
                </p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); setIsDropping(false); }}
                className="text-white/40 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* MAIN SCREEN CONTENT */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col items-center justify-start gap-8">
        
        {/* Prominent Centered Test Notification Button */}
        <div className="w-full flex justify-center pt-2">
          <button
            onClick={triggerTopDrop}
            className="px-8 py-3.5 bg-gradient-to-r from-purple-500 to-violet-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-purple-900/30 hover:opacity-95 transition-all flex items-center gap-2 active:scale-95"
          >
            <Play className="w-4 h-4 fill-current" /> Test Notification
          </button>
        </div>

        {/* INLINE MODULAR CARD CONTROLS */}
        <section className="w-full bg-[#151221] border border-[#2a2442] rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#2a2442]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-purple-500/15 flex items-center justify-center text-purple-400">
                <Palette className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">Card Style Customizer</h3>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">Background Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={bgColor}
                  onChange={e => setBgColor(e.target.value)}
                  className="w-10 h-10 rounded-xl bg-transparent border border-[#2a2442] cursor-pointer"
                />
                <input
                  type="text"
                  value={bgColor}
                  onChange={e => setBgColor(e.target.value)}
                  className="flex-1 px-3 py-2 bg-[#0e0c14] border border-[#2a2442] rounded-xl text-xs font-mono text-white"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-medium text-slate-300">Opacity</label>
                <span className="text-xs font-mono text-purple-400">{bgOpacity}%</span>
              </div>
              <input
                type="range" min="20" max="100" value={bgOpacity}
                onChange={e => setBgOpacity(Number(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-medium text-slate-300">Corner Radius</label>
                <span className="text-xs font-mono text-purple-400">{cornerRadius}px</span>
              </div>
              <input
                type="range" min="4" max="36" value={cornerRadius}
                onChange={e => setCornerRadius(Number(e.target.value))}
                className="w-full accent-purple-500 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">Border Style</label>
              <div className="grid grid-cols-4 gap-1.5">
                {(['none', 'solid', 'glow', 'dashed'] as const).map(style => (
                  <button
                    key={style}
                    onClick={() => setBorderStyle(style)}
                    className={`py-2 text-[11px] font-medium rounded-lg border capitalize ${
                      borderStyle === style ? 'bg-purple-500/20 text-purple-300 border-purple-500' : 'bg-[#0e0c14] text-slate-400 border-[#2a2442]'
                    }`}
                  >
                    {style}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 5 Graphic Animations Selector */}
          <div className="pt-6 border-t border-[#2a2442]">
            <h4 className="text-xs font-bold text-white mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" /> Entrance Animations
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ANIMATION_LIST.map(anim => (
                <button
                  key={anim.id}
                  onClick={() => {
                    setAnimationClass(anim.id);
                    triggerTopDrop();
                  }}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    animationClass === anim.id
                      ? 'bg-purple-500/20 border-purple-500 text-purple-200 shadow-sm ring-1 ring-purple-500/30 font-medium'
                      : 'bg-[#0e0c14] border-[#2a2442] text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="text-xs">{anim.name}</span>
                </button>
              ))}
            </div>
          </div>

        </section>

      </main>

    </div>
  );
}

function hexToRgba(hex: string, alpha: number): string {
  let c = hex.replace('#', '');
  if (c.length === 3) c = c.split('').map(char => char + char).join('');
  const num = parseInt(c, 16);
  return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
}
