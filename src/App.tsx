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
  ChevronDown,
  Zap,
  X,
  Smartphone,
  Layers,
  Sliders,
  CheckCircle,
  Clock,
  MessageSquare
} from 'lucide-react';

const ANIMATION_LIST = [
  { id: 'anim-cyber-neon', name: 'Cyber Neon Pulse' },
  { id: 'anim-glass-morph', name: 'Liquid Glass Morph' },
  { id: 'anim-particle-burst', name: 'Particle Burst Slide' },
  { id: 'anim-hologram-flip', name: '3D Hologram Flip' },
  { id: 'anim-electric-shock', name: 'Electric Shockwave' }
];

export default function App() {
  // Active Tab for Full-Width Custom Editors
  const [activeEditorTab, setActiveEditorTab] = useState<'content' | 'design' | 'animation'>('content');

  const [isAppsDropdownOpen, setIsAppsDropdownOpen] = useState(false);

  // Content Editor State
  const [showIcon, setShowIcon] = useState(true);
  const [showAppName, setShowAppName] = useState(true);
  const [showTitle, setShowTitle] = useState(true);
  const [showMessage, setShowMessage] = useState(true);
  const [showTimestamp, setShowTimestamp] = useState(true);
  const [showActions, setShowActions] = useState(true);
  const [layoutMode, setLayoutMode] = useState<'compact' | 'expanded'>('expanded');

  // Design Editor State
  const [bgColor, setBgColor] = useState('#151221');
  const [bgOpacity, setBgOpacity] = useState(90);
  const [cornerRadius, setCornerRadius] = useState(20);
  const [borderStyle, setBorderStyle] = useState<'none' | 'outline' | 'glow' | 'double'>('glow');
  const [cardWidth, setCardWidth] = useState<'standard' | 'full'>('standard');
  const [iconSize, setIconSize] = useState(40);

  // Animation Stage Editor State (5 animations + 3-stage timeline)
  const [animationClass, setAnimationClass] = useState('anim-cyber-neon');
  const [stage1Scale, setStage1Scale] = useState(85); // % entry scale
  const [stage2Intensity, setStage2Intensity] = useState(80); // peak glow/graphic intensity
  const [stage3Speed, setStage3Speed] = useState(450); // damping duration ms

  const [isDropping, setIsDropping] = useState(false);
  const [dropKey, setDropKey] = useState(0);

  // Startup Permission Modal
  const [showStartupModal, setShowStartupModal] = useState(true);
  const [notificationAccess, setNotificationAccess] = useState(false);
  const [overlayPermission, setOverlayPermission] = useState(false);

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

  return (
    <div className="min-h-screen bg-[#0e0c14] text-[#f3e8ff] flex flex-col selection:bg-purple-500/30 selection:text-purple-300">
      
      {/* Seamless Clean Top Ribbon */}
      <header className="sticky top-0 z-40 flex items-center justify-between gap-4 px-6 py-4 bg-[#0e0c14]/90 backdrop-blur-md border-b border-[#231e36]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white shadow-md shadow-purple-900/40">
            <Zap className="w-4 h-4 fill-current" />
          </div>
          <span className="text-xs font-bold tracking-wider uppercase text-purple-200 font-mono">RIDER Studio</span>
        </div>

        <div className="relative">
          <button
            onClick={() => setIsAppsDropdownOpen(!isAppsDropdownOpen)}
            className="px-4 py-2 bg-gradient-to-r from-purple-500/25 to-violet-500/25 border border-purple-500/40 rounded-xl text-xs font-semibold text-white flex items-center gap-2 hover:bg-purple-500/35 transition-all shadow-md shadow-purple-900/20"
          >
            <Smartphone className="w-4 h-4 text-purple-400" />
            <span>Installed Apps</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isAppsDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {isAppsDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-[#151221] border border-[#2a2442] rounded-2xl shadow-2xl py-3 px-4 z-50 text-center">
              <p className="text-xs text-slate-400 py-2 font-mono">
                PackageManager bridge ready. No third-party demo apps loaded.
              </p>
            </div>
          )}
        </div>
      </header>

      {/* STARTUP PERMISSION MODAL FOR APK / CAPACITOR */}
      {showStartupModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#151221] border border-purple-500/30 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-400 mx-auto flex items-center justify-center shadow-lg shadow-purple-900/40">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Android Notification Access</h3>
              <p className="text-xs text-slate-400">
                Required for NotificationListenerService and SYSTEM_ALERT_WINDOW overlay when compiled to APK via Capacitor.
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-4 bg-[#0e0c14] border border-[#2a2442] rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block">Notification Listener</span>
                  <span className="text-[11px] text-purple-300">Read incoming notifications</span>
                </div>
                <button
                  onClick={() => setNotificationAccess(!notificationAccess)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-colors ${
                    notificationAccess ? 'bg-emerald-500/20 text-emerald-400' : 'bg-purple-500 text-white shadow-md shadow-purple-900/40'
                  }`}
                >
                  {notificationAccess ? 'Granted' : 'Grant'}
                </button>
              </div>

              <div className="p-4 bg-[#0e0c14] border border-[#2a2442] rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-white block">Display Over Apps</span>
                  <span className="text-[11px] text-purple-300">Render custom heads-up UI</span>
                </div>
                <button
                  onClick={() => setOverlayPermission(!overlayPermission)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-colors ${
                    overlayPermission ? 'bg-emerald-500/20 text-emerald-400' : 'bg-purple-500 text-white shadow-md shadow-purple-900/40'
                  }`}
                >
                  {overlayPermission ? 'Granted' : 'Grant'}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setShowStartupModal(false)}
                className="w-full py-3 bg-gradient-to-r from-purple-500 to-violet-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-purple-900/30 hover:opacity-95 transition-all"
              >
                Launch Customizer Studio
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REAL TOP-DROP NOTIFICATION PREVIEW (Self-App Only: RIDER Notification Customizer) */}
      <div className="fixed top-4 left-0 right-0 z-50 pointer-events-none flex justify-center px-4">
        {isDropping && (
          <div
            key={dropKey}
            style={{
              backgroundColor: hexToRgba(bgColor, bgOpacity / 100),
              borderRadius: `${cornerRadius}px`,
              border: borderStyle === 'none' ? 'none' : borderStyle === 'glow' ? `2px solid #c084fc` : borderStyle === 'outline' ? `1px solid #c084fc` : borderStyle === 'double' ? `3px double #c084fc` : 'none',
              boxShadow: borderStyle === 'glow' ? `0 0 ${stage2Intensity / 2}px rgba(192,132,252,0.7), inset 0 0 ${stage2Intensity / 4}px rgba(168,85,247,0.4)` : '0 20px 50px rgba(0,0,0,0.7)',
              width: cardWidth === 'full' ? '100%' : '440px',
              ['--anim-speed' as any]: `${stage3Speed}ms`
            }}
            className={`pointer-events-auto p-4 rider-glass ${animationClass} cursor-pointer shadow-2xl transition-all`}
            onClick={() => setIsDropping(false)}
          >
            <div className="flex items-start gap-3.5">
              {showIcon && (
                <div
                  style={{ width: `${iconSize}px`, height: `${iconSize}px`, minWidth: `${iconSize}px` }}
                  className="rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white shadow-md shrink-0"
                >
                  <Zap className="w-5 h-5 fill-current" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  {showAppName && (
                    <span className="text-xs font-bold text-purple-200 truncate">
                      RIDER Notification Customizer
                    </span>
                  )}
                  {showTimestamp && (
                    <span className="text-[10px] text-purple-300/70 font-mono">Now</span>
                  )}
                </div>
                {showTitle && (
                  <h4 className="text-xs font-semibold text-white truncate mb-0.5">
                    Live Notification Preview
                  </h4>
                )}
                {showMessage && (
                  <p className="text-[11px] text-purple-100/85 leading-relaxed">
                    Configured with stage damping {stage3Speed}ms and intensity {stage2Intensity}%.
                  </p>
                )}

                {showActions && layoutMode === 'expanded' && (
                  <div className="mt-3 pt-2.5 border-t border-purple-500/20 flex items-center gap-3 text-[11px] font-medium text-purple-300">
                    <button className="hover:text-white transition-colors">Dismiss</button>
                    <span>·</span>
                    <button className="hover:text-white transition-colors text-purple-200 font-semibold">Reply</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* FULL-SCREEN SEAMLESS LAYOUT & TABBED EDITORS */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col items-center gap-8">
        
        {/* Prominent Centered Test Notification Button */}
        <div className="w-full flex justify-center pt-2">
          <button
            onClick={triggerTopDrop}
            className="px-8 py-3.5 bg-gradient-to-r from-purple-500 to-violet-600 text-white text-xs font-bold rounded-xl shadow-lg shadow-purple-900/30 hover:opacity-95 transition-all flex items-center gap-2 active:scale-95"
          >
            <Play className="w-4 h-4 fill-current" /> Test Notification
          </button>
        </div>

        {/* Tabbed Navigation Bar for Full-Width Editors */}
        <div className="w-full flex items-center justify-center gap-2 p-1.5 bg-[#151221] border border-[#2a2442] rounded-2xl">
          <button
            onClick={() => setActiveEditorTab('content')}
            className={`flex-1 py-3 px-4 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
              activeEditorTab === 'content'
                ? 'bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-md shadow-purple-900/30'
                : 'text-slate-400 hover:text-white hover:bg-purple-950/30'
            }`}
          >
            <Layers className="w-4 h-4" /> Content Editor
          </button>
          <button
            onClick={() => setActiveEditorTab('design')}
            className={`flex-1 py-3 px-4 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
              activeEditorTab === 'design'
                ? 'bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-md shadow-purple-900/30'
                : 'text-slate-400 hover:text-white hover:bg-purple-950/30'
            }`}
          >
            <Palette className="w-4 h-4" /> Design Editor
          </button>
          <button
            onClick={() => setActiveEditorTab('animation')}
            className={`flex-1 py-3 px-4 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${
              activeEditorTab === 'animation'
                ? 'bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-md shadow-purple-900/30'
                : 'text-slate-400 hover:text-white hover:bg-purple-950/30'
            }`}
          >
            <Sparkles className="w-4 h-4" /> Animation Stage Editor
          </button>
        </div>

        {/* FULL-WIDTH ACTIVE EDITOR SECTION */}
        <div className="w-full bg-[#151221] border border-[#2a2442] rounded-3xl p-6 sm:p-8 shadow-2xl">
          
          {/* TAB 1: CONTENT EDITOR */}
          {activeEditorTab === 'content' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#2a2442]">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-purple-400" /> Notification Content Toggles
                </h3>
                <span className="text-xs font-mono text-purple-300/80">What to Show</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { label: 'App Icon', val: showIcon, set: setShowIcon },
                  { label: 'App Name', val: showAppName, set: setShowAppName },
                  { label: 'Notification Title', val: showTitle, set: setShowTitle },
                  { label: 'Message Body', val: showMessage, set: setShowMessage },
                  { label: 'Timestamp', val: showTimestamp, set: setShowTimestamp },
                  { label: 'Quick Action Buttons', val: showActions, set: setShowActions }
                ].map((toggle, idx) => (
                  <div key={idx} className="p-4 bg-[#0e0c14] border border-[#2a2442] rounded-2xl flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-200">{toggle.label}</span>
                    <button
                      onClick={() => toggle.set(!toggle.val)}
                      className={`w-11 h-6 rounded-full transition-colors relative p-0.5 ${
                        toggle.val ? 'bg-purple-500' : 'bg-slate-800'
                      }`}
                    >
                      <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                        toggle.val ? 'translate-x-5' : 'translate-x-0'
                      }`}></div>
                    </button>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#2a2442]">
                <label className="block text-xs font-medium text-slate-300 mb-2">Card Layout Mode</label>
                <div className="grid grid-cols-2 gap-3 max-w-sm">
                  {(['compact', 'expanded'] as const).map(mode => (
                    <button
                      key={mode}
                      onClick={() => setLayoutMode(mode)}
                      className={`py-2.5 text-xs font-semibold rounded-xl border capitalize ${
                        layoutMode === mode ? 'bg-purple-500/20 text-purple-300 border-purple-500' : 'bg-[#0e0c14] text-slate-400 border-[#2a2442]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: DESIGN EDITOR */}
          {activeEditorTab === 'design' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#2a2442]">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Palette className="w-4 h-4 text-purple-400" /> Full Notification Card Design
                </h3>
                <span className="text-xs font-mono text-purple-300/80">Appearance</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                    <label className="text-xs font-medium text-slate-300">Card Opacity</label>
                    <span className="text-xs font-mono text-purple-400">{bgOpacity}%</span>
                  </div>
                  <input
                    type="range" min="30" max="100" value={bgOpacity}
                    onChange={e => setBgOpacity(Number(e.target.value))}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-medium text-slate-300">Corner Roundness</label>
                    <span className="text-xs font-mono text-purple-400">{cornerRadius}px</span>
                  </div>
                  <input
                    type="range" min="8" max="36" value={cornerRadius}
                    onChange={e => setCornerRadius(Number(e.target.value))}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">Border Style</label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(['none', 'outline', 'glow', 'double'] as const).map(style => (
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

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-2">Card Width</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['standard', 'full'] as const).map(w => (
                      <button
                        key={w}
                        onClick={() => setCardWidth(w)}
                        className={`py-2 text-xs font-semibold rounded-xl border capitalize ${
                          cardWidth === w ? 'bg-purple-500/20 text-purple-300 border-purple-500' : 'bg-[#0e0c14] text-slate-400 border-[#2a2442]'
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-medium text-slate-300">App Icon Size</label>
                    <span className="text-xs font-mono text-purple-400">{iconSize}px</span>
                  </div>
                  <input
                    type="range" min="28" max="56" value={iconSize}
                    onChange={e => setIconSize(Number(e.target.value))}
                    className="w-full accent-purple-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ANIMATION STAGE EDITOR */}
          {activeEditorTab === 'animation' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#2a2442]">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-purple-400" /> Animation Stage & 3-Stage Timeline Editor
                </h3>
                <span className="text-xs font-mono text-purple-300/80">Motion Engine</span>
              </div>

              {/* 5 Graphic Animations */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-3">Entrance Animation Style</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {ANIMATION_LIST.map(anim => (
                    <button
                      key={anim.id}
                      onClick={() => {
                        setAnimationClass(anim.id);
                        triggerTopDrop();
                      }}
                      className={`p-3.5 rounded-2xl border text-left transition-all ${
                        animationClass === anim.id
                          ? 'bg-purple-500/25 border-purple-500 text-purple-200 ring-1 ring-purple-500/40 font-semibold'
                          : 'bg-[#0e0c14] border-[#2a2442] text-slate-400 hover:text-white'
                      }`}
                    >
                      <span className="text-xs">{anim.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3-Stage Timeline Customizer */}
              <div className="pt-6 border-t border-[#2a2442] space-y-5">
                <h4 className="text-xs font-bold text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-purple-400" /> 3-Stage Timeline Customizer
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {/* Stage 1 */}
                  <div className="p-4 bg-[#0e0c14] border border-[#2a2442] rounded-2xl space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-purple-300">Stage 1: Entry Scale</span>
                      <span className="text-xs font-mono text-purple-400">{stage1Scale}%</span>
                    </div>
                    <input
                      type="range" min="60" max="100" value={stage1Scale}
                      onChange={e => setStage1Scale(Number(e.target.value))}
                      className="w-full accent-purple-500 cursor-pointer"
                    />
                    <p className="text-[10px] text-slate-400">Controls initial scale and starting descent offset.</p>
                  </div>

                  {/* Stage 2 */}
                  <div className="p-4 bg-[#0e0c14] border border-[#2a2442] rounded-2xl space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-purple-300">Stage 2: Peak Intensity</span>
                      <span className="text-xs font-mono text-purple-400">{stage2Intensity}%</span>
                    </div>
                    <input
                      type="range" min="40" max="100" value={stage2Intensity}
                      onChange={e => setStage2Intensity(Number(e.target.value))}
                      className="w-full accent-purple-500 cursor-pointer"
                    />
                    <p className="text-[10px] text-slate-400">Controls peak glow and graphic sweep intensity.</p>
                  </div>

                  {/* Stage 3 */}
                  <div className="p-4 bg-[#0e0c14] border border-[#2a2442] rounded-2xl space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-purple-300">Stage 3: Settle Damping</span>
                      <span className="text-xs font-mono text-purple-400">{stage3Speed}ms</span>
                    </div>
                    <input
                      type="range" min="200" max="1000" step="50" value={stage3Speed}
                      onChange={e => setStage3Speed(Number(e.target.value))}
                      className="w-full accent-purple-500 cursor-pointer"
                    />
                    <p className="text-[10px] text-slate-400">Controls spring damping duration and speed.</p>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>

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
