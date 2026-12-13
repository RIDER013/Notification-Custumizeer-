/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Bell,
  Palette,
  Sparkles,
  Play,
  Zap,
  Layers,
  Sliders,
  ChevronDown,
  Smartphone,
  Check
} from 'lucide-react';

const T=[
['Glacier','#effdff','#3cc8f0','#06304f','crystal','snow','comet','shatter',0,'❄'],
['Inferno','#fff2b0','#ff6a00','#3a0800','flame','ember','drop','burn',1,'♨'],
['Thunder God','#e8f6ff','#3d8bff','#07103a','bolt','spark','zoom','blink',2,'ϟ'],
['Golden Wings','#fff6c8','#f0b323','#3d2800','wing','feather','open','lift',1,'♛'],
['Toxic','#eaffb0','#69e01c','#0c2a02','drip','bubble','drop','melt',3,'☣'],
['Sakura','#fff0f6','#ff7fb0','#4a0f2b','flower','petal','slide','lift',3,'✿'],
['Galaxy','#f1e6ff','#8a4dff','#140833','orbit','star','portal','collapse',3,'✦'],
['Blood Moon','#ffd0d0','#e0122f','#2a0008','blade','shard','slash','split',2,'☾'],
['Cyber Pixel','#d8fffb','#00e5d0','#062b33','circuit','pixel','pixel','pixel',2,'⌘'],
['Pharaoh','#fff0c0','#d99a1e','#10243f','rays','dust','open','melt',0,'☥'],
['Ocean Wave','#e0fbff','#1e9fd8','#032747','wave','bubble','slide','slide',3,'≋'],
['Dragon Scale','#d9ffe8','#12b76a','#052b1c','horn','ember','zoom','shatter',0,'♆'],
['Phantom','#e9f0ff','#7b86b8','#10121f','smoke','wisp','fade','smoke',1,'☠'],
['Steampunk','#ffe6c2','#c2772e','#2b1606','gear','spark','spin','collapse',0,'⚙'],
['Solar Flare','#fffbe0','#ffb000','#5a1d00','rays','spark','portal','blink',3,'☀'],
['Crystal Amethyst','#fbeaff','#c04cf0','#2e0745','crystal','star','flip','shatter',2,'◆'],
['Samurai','#fff1ea','#ff4b3a','#141018','blade','petal','slash','split',1,'⚔'],
['Jungle','#f0ffd6','#57a82c','#132a0b','vine','leaf','open','slide',3,'❦'],
['Royal Neon','#ffe3fb','#ff2bd6','#1a0636','orbit','pixel','flip','blink',2,'★'],
['Diamond Rain','#ffffff','#9fd8e8','#1b2a38','wing','shard','comet','shatter',0,'♦']];

const NOTIFICATION_THEMES = T.map((item) => ({
  name: item[0] as string,
  light: item[1] as string,
  mid: item[2] as string,
  dark: item[3] as string,
  symbol: item[9] as string
}));

export default function App() {
  const [activeEditorTab, setActiveEditorTab] = useState<'content' | 'design' | 'animation'>('content');
  const [selectedThemeIndex, setSelectedThemeIndex] = useState(0);
  const currentTheme = NOTIFICATION_THEMES[selectedThemeIndex];

  // Installed Apps Dropdown State
  const [isAppsDropdownOpen, setIsAppsDropdownOpen] = useState(false);

  // Click Outside to close dropdown
  useEffect_(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest('.apps-dropdown-container')) {
        setIsAppsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Content Editor State
  const [appName, setAppName] = useState('Customize Notifications');
  const [titleText, setTitleText] = useState('Live Notification Preview');
  const [messageText, setMessageText] = useState('Your customized notification style and animation will appear here.');
  const [layoutMode, setLayoutMode] = useState<'compact' | 'expanded'>('expanded');

  // Element Selection & Individual Sizes State
  const [selectedElement, setSelectedElement] = useState<'icon' | 'appName' | 'title' | 'message'>('title');
  const [iconSize, setIconSize] = useState(36);
  const [appNameSize, setAppNameSize] = useState(11); // text-[11px]
  const [titleSize, setTitleSize] = useState(11); // text-[11px]
  const [messageSize, setMessageSize] = useState(10); // text-[10px]

  // Design Editor State
  const [bgColor, setBgColor] = useState('#151221');
  const [bgOpacity, setBgOpacity] = useState(90);
  const [cornerRadius, setCornerRadius] = useState(16);
  const [borderStyle, setBorderStyle] = useState<'none' | 'outline' | 'glow' | 'double'>('glow');
  const [cardWidth, setCardWidth] = useState<'standard' | 'full'>('standard');

  // Animation Stage Editor State
  const [animationClass, setAnimationClass] = useState('anim-cyber-neon');
  const [stage1Scale, setStage1Scale] = useState(85);
  const [stage2Intensity, setStage2Intensity] = useState(80);
  const [stage3Speed, setStage3Speed] = useState(450);

  // Preview Drop State with 3.5s Auto-Dismiss Timer
  const [isDropping, setIsDropping] = useState(false);
  const [dropKey, setDropKey] = useState(0);

  const triggerTopDrop = () => {
    setIsDropping(false);
    setTimeout(() => {
      setDropKey(prev => prev + 1);
      setIsDropping(true);
    }, 50);

    setTimeout(() => {
      setIsDropping(false);
    }, 3550);
  };

  return (
    <div className="min-h-screen bg-[#0e0c14] text-[#f3e8ff] flex flex-col selection:bg-purple-500/30 selection:text-purple-300">
      
      {/* Top Ribbon */}
      <header className="sticky top-0 z-40 flex items-center justify-between gap-4 px-6 py-3 bg-[#0e0c14]/90 backdrop-blur-md border-b border-[#231e36]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center text-white shadow-md shadow-purple-900/40">
            <Zap className="w-3.5 h-3.5 fill-current" />
          </div>
          <span className="text-xs font-bold tracking-wider uppercase text-purple-200 font-mono">Customize Notifications</span>
        </div>

        <div className="flex items-center gap-2 relative">
          <div className="relative apps-dropdown-container">
            <button
              onClick={() => setIsAppsDropdownOpen(!isAppsDropdownOpen)}
              className="w-9 h-9 rounded-xl bg-[#151221] border border-[#2a2442] text-purple-300 flex items-center justify-center hover:bg-purple-950/40 transition-all shadow-sm"
              title="Installed Apps"
            >
              <ChevronDown className={`w-4 h-4 transition-transform ${isAppsDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isAppsDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-[#151221] border border-[#2a2442] rounded-2xl shadow-2xl py-3 px-4 z-50 text-center">
                <div className="flex items-center justify-center gap-2 mb-2 text-xs font-bold text-purple-300">
                  <Smartphone className="w-4 h-4 text-purple-400" />
                  <span>Installed Apps Bridge</span>
                </div>
                <p className="text-[11px] text-slate-400 py-1 font-mono mb-2">
                  Ready to connect device notifications & installed apps.
                </p>
                <button
                  onClick={() => {
                    alert('To capture real device notifications, please enable Notification Access for this app in your Android Settings.');
                  }}
                  className="w-full py-1.5 px-3 bg-purple-600 hover:bg-purple-500 text-white text-[11px] font-semibold rounded-lg transition-all shadow-sm"
                >
                  Enable Notification Access
                </button>
              </div>
            )}
          </div>

          <button
            onClick={triggerTopDrop}
            className="w-9 h-9 rounded-xl bg-gradient-to-r from-purple-500 to-violet-600 text-white flex items-center justify-center shadow-md shadow-purple-900/30 hover:opacity-95 transition-all active:scale-95"
            title="Test Notification"
          >
            <Play className="w-4 h-4 fill-current ml-0.5" />
          </button>
        </div>
      </header>

      {/* REAL TOP-DROP NOTIFICATION PREVIEW */}
      <div className="fixed top-4 left-0 right-0 z-50 pointer-events-none flex justify-center px-4">
        {isDropping && (
          <div
            key={dropKey}
            style={{
              width: cardWidth === 'full' ? '100%' : '420px',
              ['--anim-speed' as any]: `${stage3Speed}ms`
            }}
            className="pointer-events-auto cursor-pointer shadow-2xl transition-all"
            onClick={() => setIsDropping(false)}
          >
            <NotificationCanvasPlayer
              themeIndex={selectedThemeIndex}
              appName={appName}
              titleText={titleText}
              messageText={messageText}
            />
          </div>
        )}
      </div>

      {/* FULL-SCREEN LAYOUT */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-4 flex flex-col lg:flex-row gap-6 items-start">
        
        {/* LEFT / CENTER: Inline Live Preview & Active Editor */}
        <div className="flex-1 w-full space-y-4">
          
          {/* Inline Live Preview Card with Tap-to-Select Elements */}
          <div className="w-full max-w-md mx-auto space-y-2">
            <div
              style={{
                backgroundColor: hexToRgba(bgColor, bgOpacity / 100),
                borderRadius: `${cornerRadius}px`,
                border: borderStyle === 'none' ? 'none' : borderStyle === 'glow' ? `2px solid #c084fc` : borderStyle === 'outline' ? `1px solid #c084fc` : borderStyle === 'double' ? `3px double #c084fc` : 'none',
                boxShadow: borderStyle === 'glow' ? `0 0 16px rgba(192,132,252,0.35)` : '0 8px 24px rgba(0,0,0,0.4)',
                width: '100%'
              }}
              className="p-3.5 rider-glass transition-all"
            >
              <div className="flex items-start gap-3">
                <div
                  style={{ width: `${iconSize}px`, height: `${iconSize}px`, minWidth: `${iconSize}px`, backgroundColor: currentTheme.mid }}
                  className="rounded-xl flex items-center justify-center text-white shadow-md shrink-0 opacity-90"
                >
                  <span className="text-sm font-bold">{currentTheme.symbol}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span
                      style={{ fontSize: `${appNameSize}px` }}
                      className="font-bold text-purple-200 truncate"
                    >
                      {appName}
                    </span>
                    <span className="text-[9px] text-purple-300/70 font-mono">Just now</span>
                  </div>

                  <h4
                    style={{ fontSize: `${titleSize}px` }}
                    className="font-semibold text-white truncate mb-0.5"
                  >
                    {titleText}
                  </h4>

                  <p
                    style={{ fontSize: `${messageSize}px` }}
                    className="text-purple-100/85 leading-tight"
                  >
                    {messageText}
                  </p>

                  {layoutMode === 'expanded' && (
                    <div className="mt-2 pt-1.5 border-t border-purple-500/20 flex items-center gap-2.5 text-[10px] font-medium text-purple-300">
                      <button className="hover:text-white transition-colors">Dismiss</button>
                      <span>·</span>
                      <button className="hover:text-white transition-colors text-purple-200 font-semibold">Reply</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Active Editor Panel */}
          <div className="w-full bg-[#151221]/50 border border-[#2a2442]/60 rounded-2xl p-4 sm:p-5">
            
            {/* TAB 1: CONTENT EDITOR */}
            {activeEditorTab === 'content' && (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-300 mb-1">App Name</label>
                    <input
                      type="text"
                      value={appName}
                      onChange={e => setAppName(e.target.value)}
                      className="w-full px-3 py-1.5 bg-[#0e0c14] border border-[#2a2442] rounded-lg text-xs text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-300 mb-1">Title</label>
                    <input
                      type="text"
                      value={titleText}
                      onChange={e => setTitleText(e.target.value)}
                      className="w-full px-3 py-1.5 bg-[#0e0c14] border border-[#2a2442] rounded-lg text-xs text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-slate-300 mb-1">Message Body</label>
                    <textarea
                      rows={2}
                      value={messageText}
                      onChange={e => setMessageText(e.target.value)}
                      className="w-full px-3 py-1.5 bg-[#0e0c14] border border-[#2a2442] rounded-lg text-xs text-white focus:outline-none focus:border-purple-500 resize-none"
                    />
                  </div>
                </div>

                <div className="pt-1">
                  <label className="block text-[11px] font-medium text-slate-300 mb-1">Layout Mode</label>
                  <div className="grid grid-cols-2 gap-2 max-w-xs">
                    {(['compact', 'expanded'] as const).map(mode => (
                      <button
                        key={mode}
                        onClick={() => setLayoutMode(mode)}
                        className={`py-1.5 text-[11px] font-semibold rounded-lg border capitalize ${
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

            {/* TAB 2: DESIGN EDITOR (Includes Quick Size Adjuster for Selected Element) */}
            {activeEditorTab === 'design' && (
              <div className="space-y-4">
                <div className="space-y-2 p-3 bg-purple-950/40 border border-purple-500/30 rounded-xl">
                  <span className="text-xs font-bold text-purple-200 block mb-2">Element Sizing</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-[11px]">Icon Size</span>
                      <input type="range" min="24" max="56" value={iconSize} onChange={e => setIconSize(Number(e.target.value))} className="w-28 accent-purple-500 cursor-pointer" />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-[11px]">App Name Size</span>
                      <input type="range" min="9" max="18" value={appNameSize} onChange={e => setAppNameSize(Number(e.target.value))} className="w-28 accent-purple-500 cursor-pointer" />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-[11px]">Title Size</span>
                      <input type="range" min="9" max="18" value={titleSize} onChange={e => setTitleSize(Number(e.target.value))} className="w-28 accent-purple-500 cursor-pointer" />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-[11px]">Message Size</span>
                      <input type="range" min="8" max="16" value={messageSize} onChange={e => setMessageSize(Number(e.target.value))} className="w-28 accent-purple-500 cursor-pointer" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-300 mb-1">Background</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={bgColor}
                        onChange={e => setBgColor(e.target.value)}
                        className="w-10 h-10 rounded-xl bg-transparent border border-[#2a2442] cursor-pointer"
                      />
                      <span className="text-xs font-mono text-purple-300">Pick Color</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-[11px] font-medium text-slate-300">Opacity</label>
                      <span className="text-[10px] font-mono text-purple-400">{bgOpacity}%</span>
                    </div>
                    <input
                      type="range" min="30" max="100" value={bgOpacity}
                      onChange={e => setBgOpacity(Number(e.target.value))}
                      className="w-full accent-purple-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="text-[11px] font-medium text-slate-300">Corner Radius</label>
                      <span className="text-[10px] font-mono text-purple-400">{cornerRadius}px</span>
                    </div>
                    <input
                      type="range" min="8" max="36" value={cornerRadius}
                      onChange={e => setCornerRadius(Number(e.target.value))}
                      className="w-full accent-purple-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-300 mb-1">Border Style</label>
                    <div className="grid grid-cols-4 gap-1">
                      {(['none', 'outline', 'glow', 'double'] as const).map(style => (
                        <button
                          key={style}
                          onClick={() => setBorderStyle(style)}
                          className={`py-1.5 text-[10px] font-medium rounded-md border capitalize ${
                            borderStyle === style ? 'bg-purple-500/20 text-purple-300 border-purple-500' : 'bg-[#0e0c14] text-slate-400 border-[#2a2442]'
                          }`}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-300 mb-1">Card Width</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {(['standard', 'full'] as const).map(w => (
                        <button
                          key={w}
                          onClick={() => setCardWidth(w)}
                          className={`py-1.5 text-[11px] font-semibold rounded-lg border capitalize ${
                            cardWidth === w ? 'bg-purple-500/20 text-purple-300 border-purple-500' : 'bg-[#0e0c14] text-slate-400 border-[#2a2442]'
                          }`}
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: ANIMATION STAGE EDITOR */}
            {activeEditorTab === 'animation' && (
              <div className="space-y-4">
                <div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 max-h-56 overflow-y-auto pr-1">
                    {NOTIFICATION_THEMES.map((theme, idx) => (
                      <button
                        key={theme.name}
                        onClick={() => {
                          setSelectedThemeIndex(idx);
                          triggerTopDrop();
                        }}
                        style={{ borderLeft: `4px solid ${theme.mid}` }}
                        className={`p-2 rounded-lg border text-left transition-all flex items-center justify-between ${
                          selectedThemeIndex === idx
                            ? 'bg-purple-500/25 border-purple-500 text-purple-200 ring-1 ring-purple-500/40 font-semibold'
                            : 'bg-[#0e0c14] border-[#2a2442] text-slate-400 hover:text-white'
                        }`}
                      >
                        <span className="text-[11px] truncate">{theme.name}</span>
                        <span className="text-sm shrink-0 ml-1">{theme.symbol}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1.5">Live Canvas Player Preview</label>
                  <NotificationCanvasPlayer
                    themeIndex={selectedThemeIndex}
                    appName={appName}
                    titleText={titleText}
                    messageText={messageText}
                  />
                </div>

                <div className="pt-1 space-y-2">
                  <h4 className="text-[11px] font-bold text-white flex items-center gap-1">
                    <Sliders className="w-3 h-3 text-purple-400" /> 3-Stage Timeline
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-2.5 bg-[#0e0c14] border border-[#2a2442] rounded-xl space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-purple-300">Scale</span>
                        <span className="text-[10px] font-mono text-purple-400">{stage1Scale}%</span>
                      </div>
                      <input
                        type="range" min="60" max="100" value={stage1Scale}
                        onChange={e => setStage1Scale(Number(e.target.value))}
                        className="w-full accent-purple-500 cursor-pointer"
                      />
                    </div>

                    <div className="p-2.5 bg-[#0e0c14] border border-[#2a2442] rounded-xl space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-purple-300">Intensity</span>
                        <span className="text-[10px] font-mono text-purple-400">{stage2Intensity}%</span>
                      </div>
                      <input
                        type="range" min="40" max="100" value={stage2Intensity}
                        onChange={e => setStage2Intensity(Number(e.target.value))}
                        className="w-full accent-purple-500 cursor-pointer"
                      />
                    </div>

                    <div className="p-2.5 bg-[#0e0c14] border border-[#2a2442] rounded-xl space-y-1">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-purple-300">Speed</span>
                        <span className="text-[10px] font-mono text-purple-400">{stage3Speed}ms</span>
                      </div>
                      <input
                        type="range" min="200" max="1000" step="50" value={stage3Speed}
                        onChange={e => setStage3Speed(Number(e.target.value))}
                        className="w-full accent-purple-500 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* RIGHT SIDE: Compact Vertical Tab Bar */}
        <div className="w-full lg:w-48 flex lg:flex-col gap-2 p-1.5 bg-[#151221]/80 border border-[#2a2442] rounded-xl shrink-0">
          <button
            onClick={() => setActiveEditorTab('content')}
            className={`flex-1 lg:flex-initial py-2.5 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center lg:justify-start gap-2 ${
              activeEditorTab === 'content'
                ? 'bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> Content
          </button>
          <button
            onClick={() => setActiveEditorTab('design')}
            className={`flex-1 lg:flex-initial py-2.5 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center lg:justify-start gap-2 ${
              activeEditorTab === 'design'
                ? 'bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Palette className="w-3.5 h-3.5" /> Design
          </button>
          <button
            onClick={() => setActiveEditorTab('animation')}
            className={`flex-1 lg:flex-initial py-2.5 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center lg:justify-start gap-2 ${
              activeEditorTab === 'animation'
                ? 'bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> Animation
          </button>
        </div>

      </main>

    </div>
  );
}

function NotificationCanvasPlayer({ themeIndex, appName, titleText, messageText }: { themeIndex: number, appName: string, titleText: string, messageText: string }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const x = canvas.getContext('2d');
    if (!x) return;

    const W = 460, H = 220, S = 2;
    canvas.width = W * S;
    canvas.height = H * S;

    const off = document.createElement('canvas');
    off.width = W * S;
    off.height = H * S;
    const g = off.getContext('2d');
    if (!g) return;
    g.scale(S, S);

    const th = T[themeIndex];
    let t0 = performance.now();
    let animId: number;

    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const out = (v: number) => 1 - Math.pow(1 - clamp(v), 3);
    const back = (v: number) => { v = clamp(v) - 1; return 1 + v * v * (2.7 * v + 1.7); };
    const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
    const path = (o: CanvasRenderingContext2D, p: number[][]) => { o.beginPath(); p.forEach((q, i) => i ? o.lineTo(q[0], q[1]) : o.moveTo(q[0], q[1])); o.closePath(); };
    const lg = (o: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, s: string[]) => { const l = o.createLinearGradient(x0, y0, x1, y1); s.forEach((q, i) => l.addColorStop(i / (s.length - 1), q)); return l; };

    const spike = (px: number, py: number, a: number, len: number, w: number, k: number, curve: number) => {
      if (k <= 0) return;
      g.save(); g.translate(px, py); g.rotate(a * Math.PI / 180); g.scale(k, Math.min(k, 1));
      g.fillStyle = lg(g, 0, 0, len, 0, [th[3] as string, th[2] as string, th[1] as string]); g.shadowColor = th[2] as string; g.shadowBlur = 14;
      g.beginPath(); g.moveTo(-4, -w); g.quadraticCurveTo(len * .5, -w - curve, len, 0); g.quadraticCurveTo(len * .5, w * .6 - curve, -4, w); g.closePath(); g.fill(); g.restore();
    };

    const ornament = (t: number) => {
      const o = th[4], k = back((t - .5) / .5), [_, L, M, D] = th;
      g.save(); g.lineCap = 'round';
      const around = (n: number, len: number, w: number, curve: number, anim?: number) => {
        for (let i = 0; i < n; i++) {
          const top = i < n / 2, j = i % (n / 2), px = 130 + j * (260 / (n / 2 - 1));
          spike(px, top ? 84 : 134, (top ? -90 : 90) + (j - n / 4) * 9, len * (.6 + rnd(i) * .7) * (anim ? 1 + .3 * Math.sin(t * 11 + i * 2) : 1), w, back((t - .5 - i * .02) / .4), curve);
        }
        [150, 180, 212].forEach((a) => spike(84, 108, a, len + 22, w + 3, k, curve));
      };
      if (o === 'crystal') around(14, 36, 10, 0);
      if (o === 'flame') around(18, 34, 11, 14, 1);
      if (o === 'horn') around(10, 38, 12, 22);
      if (o === 'blade') { [[-168, 95], [168, 95], [-12, 80], [12, 80]].forEach(([a, l]) => spike(a > -90 && a < 90 ? 390 : 92, 108, a, l, 8, k, 6)); }
      if (o === 'wing') { for (let s of [-1, 1]) for (let i = 0; i < 7; i++) { const flap = Math.sin(t * 4) * 5; spike(s < 0 ? 92 : 392, 100 + i * 4, s < 0 ? 180 + 48 - i * 12 + flap : -48 + i * 12 - flap, 82 - i * 8, 7, back((t - .45 - i * .04) / .4), s * -10); } }
      if (o === 'rays') { g.translate(82, 108); g.rotate(t * .5); for (let i = 0; i < 16; i++) spike(0, 0, i * 22.5, i % 2 ? 52 : 68, 5, k, 0); }
      if (o === 'bolt') {
        g.shadowColor = M as string; g.shadowBlur = 18; g.strokeStyle = L as string; const f = Math.floor(t * 14);
        for (let b = 0; b < 6; b++) {
          if (rnd(f + b * 9) < .35) continue; const sx = 100 + b * 55, s = b % 2 ? 1 : -1, sy = s < 0 ? 82 : 136;
          g.lineWidth = 1.5 + rnd(b + f) * 2; g.beginPath(); g.moveTo(sx, sy);
          for (let i = 1; i < 6; i++) g.lineTo(sx + (rnd(f * 7 + b * 11 + i) - .5) * 40, sy + s * i * 10 * k);
          g.stroke();
        }
      }
      if (o === 'drip') {
        g.fillStyle = M as string; g.shadowColor = M as string; g.shadowBlur = 12;
        for (let i = 0; i < 13; i++) {
          const px = 108 + i * 22, l = (12 + rnd(i) * 30) * out((t - .6) / 1.2) * (1 + .15 * Math.sin(t * 3 + i));
          g.beginPath(); (g as any).roundRect(px - 4, 128, 8, l, 4); g.fill();
          g.beginPath(); g.arc(px, 128 + l, 5.5, 0, 7); g.fill();
        }
      }
      if (o === 'flower' || o === 'vine') {
        g.strokeStyle = o === 'vine' ? M as string : D as string; g.lineWidth = 3;
        for (const y of [80, 138]) {
          g.beginPath(); for (let i = 0; i <= 320 * out((t - .5) / .8); i += 8) g.lineTo(80 + i, y + Math.sin(i / 22 + (y > 100 ? 3 : 0)) * 8); g.stroke();
        }
        for (let i = 0; i < 12; i++) {
          const px = 94 + i * 28, py = (i % 2 ? 138 : 80) + Math.sin((px - 80) / 22 + (i % 2 ? 3 : 0)) * 8, s = back((t - .7 - i * .05) / .4) * (7 + rnd(i) * 5);
          g.save(); g.translate(px, py); g.rotate(t * .4 + i); g.fillStyle = o === 'vine' ? M as string : L as string;
          const n = o === 'vine' ? 2 : 5;
          for (let p = 0; p < n; p++) { g.rotate(6.283 / n); g.beginPath(); g.ellipse(s, 0, Math.max(0, s), Math.max(0, s * .5), 0, 0, 7); g.fill(); }
          g.fillStyle = o === 'vine' ? L as string : '#ffd34d'; g.beginPath(); g.arc(0, 0, Math.max(0, s * .3), 0, 7); g.fill(); g.restore();
        }
      }
      if (o === 'orbit') {
        g.shadowColor = M as string; g.shadowBlur = 14;
        for (let i = 0; i < 3; i++) {
          const rx = (176 + i * 14) * out((t - .4) / .6), ry = 34 + i * 10, tl = (i - 1) * .07;
          g.strokeStyle = M as string; g.lineWidth = 1.5; g.beginPath(); g.ellipse(236, 108, rx, ry, tl, 0, 7); g.stroke();
          const a = t * (2 + i) + i * 2, px = rx * Math.cos(a), py = ry * Math.sin(a);
          g.fillStyle = L as string; g.beginPath(); g.arc(236 + px * Math.cos(tl) - py * Math.sin(tl), 108 + px * Math.sin(tl) + py * Math.cos(tl), 5, 0, 7); g.fill();
        }
      }
      if (o === 'circuit') {
        g.strokeStyle = M as string; g.fillStyle = L as string; g.shadowColor = M as string; g.shadowBlur = 10; g.lineWidth = 2;
        for (let i = 0; i < 14; i++) {
          const px = 106 + i * 21, s = i % 2 ? 1 : -1, y = s < 0 ? 82 : 136, h = (14 + rnd(i) * 26) * out((t - .5 - i * .03) / .5), e = px + (rnd(i + 3) - .5) * 30;
          g.beginPath(); g.moveTo(px, y); g.lineTo(px, y + s * h * .5); g.lineTo(e, y + s * h); g.stroke();
          if (h > 2) g.fillRect(e - 3, y + s * h - 3, 6, 6);
        }
      }
      if (o === 'wave') {
        for (let i = 0; i < 3; i++) {
          g.fillStyle = [D, M, L][i] + 'aa'; g.beginPath(); g.moveTo(60, 170);
          for (let px = 60; px <= 430; px += 6) g.lineTo(px, 150 - i * 9 - k * 8 + Math.sin(px / 26 + t * (3 + i) + i * 2) * 10);
          g.lineTo(430, 120); g.lineTo(60, 120); g.fill();
        }
        g.fillStyle = M as string;
        for (let i = 0; i < 8; i++) { g.beginPath(); g.arc(130 + i * 36, 82, Math.max(0, (9 + Math.sin(t * 4 + i) * 5) * k), 3.14, 6.28); g.fill(); }
      }
      if (o === 'smoke') {
        for (let i = 0; i < 34; i++) {
          const px = 75 + rnd(i) * 330, u = (t * .5 + rnd(i + 50)) % 1, py = 130 - u * 85 + rnd(i + 9) * 20, r = 12 + u * 24;
          const q = g.createRadialGradient(px, py, 0, px, py, r);
          q.addColorStop(0, (M as string) + '99'); q.addColorStop(1, (M as string) + '00');
          g.globalAlpha = (1 - u) * out(t - .4); g.fillStyle = q; g.fillRect(px - r, py - r, 2 * r, 2 * r);
        }
      }
      if (o === 'gear') {
        const gear = (px: number, py: number, r: number, d: number) => {
          g.save(); g.translate(px, py); g.rotate(t * d); g.scale(k, k);
          g.fillStyle = lg(g, -r, -r, r, r, [L as string, M as string, D as string]);
          g.beginPath(); for (let i = 0; i < 48; i++) { const a = i / 48 * 6.283, q = i % 4 < 2 ? r : r * .8; g.lineTo(q * Math.cos(a), q * Math.sin(a)); }
          g.closePath(); g.arc(0, 0, r * .35, 0, 7, true); g.fill(); g.restore();
        };
        gear(82, 108, 56, .8); gear(396, 84, 30, -1.5); gear(360, 140, 20, 2); gear(140, 78, 18, -2);
      }
      g.restore();
    };

    const plate = () => {
      const shapeIdx = th[8] as number;
      return [
        [[84, 84], [398, 80], [414, 94], [386, 136], [96, 138], [70, 112]],
        [[82, 88], [120, 80], [400, 84], [424, 108], [400, 134], [90, 138]],
        [[96, 80], [420, 80], [390, 138], [66, 138]],
        Array.from({ length: 40 }, (_, i) => { const a = i / 40 * 6.283, cx = Math.cos(a), cy = Math.sin(a); return [244 + Math.sign(cx) * Math.pow(Math.abs(cx), .35) * 172, 109 + Math.sign(cy) * Math.pow(Math.abs(cy), .7) * 29]; })
      ][shapeIdx];
    };

    const banner = (t: number) => {
      const [_, L, M, D] = th;
      g.clearRect(0, 0, W, H); ornament(t);
      const b = plate(); g.save(); g.shadowColor = M as string; g.shadowBlur = 26; g.fillStyle = lg(g, 0, 80, 0, 138, [M as string, D as string, D as string, M as string]); path(g, b as number[][]); g.fill(); g.restore();
      g.save(); path(g, b as number[][]); g.clip(); g.fillStyle = '#0006'; g.fillRect(100, 90, 290, 40);
      const sx = ((t * .75) % 1.6) * 420; g.fillStyle = lg(g, sx, 0, sx + 60, 0, ['#fff0', '#ffffff99', '#fff0']);
      path(g, [[sx, 70], [sx + 60, 70], [sx + 30, 150], [sx - 30, 150]]); g.fill(); g.restore();
      g.lineWidth = 2.5; g.strokeStyle = lg(g, 70, 80, 414, 138, [L as string, M as string, L as string, M as string]); path(g, b as number[][]); g.stroke();
      const k = back((t - .4) / .4); g.save(); g.translate(82, 108); g.scale(k, k);
      const hex = (r: number) => Array.from({ length: 6 }, (_, i) => [r * Math.cos(i * 1.047 - 1.571), r * Math.sin(i * 1.047 - 1.571)]);
      g.shadowColor = M as string; g.shadowBlur = 22; g.fillStyle = lg(g, -30, -30, 30, 30, [L as string, M as string, D as string]); path(g, hex(34)); g.fill();
      g.shadowBlur = 0; g.fillStyle = D as string; path(g, hex(26)); g.fill();
      g.fillStyle = L as string; g.font = '30px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(th[9] as string, 0, 1); g.restore();
      g.save(); g.globalAlpha = out((t - .65) / .3); g.shadowColor = '#000'; g.shadowBlur = 6; g.fillStyle = L as string; g.font = 'italic 900 17px system-ui'; g.fillText(appName, 128, 102); g.fillStyle = '#fff'; g.font = '600 12px system-ui'; g.fillText(titleText, 128, 124); g.restore();
    };

    const particles = (t: number, a: number) => {
      const p = th[5], [_, L, M] = th; x.save(); x.shadowColor = M as string; x.shadowBlur = 8;
      for (let i = 0; i < 50; i++) {
        const up = ['ember', 'bubble', 'dust', 'wisp'].includes(p as string), v = 20 + rnd(i) * 40, r = 1.5 + rnd(i + 1) * 3;
        let px = 20 + rnd(i + 2) * 420 + Math.sin(t * 2 + i) * 10, py = (rnd(i + 3) * H + v * t * (up ? -1 : 1)) % H; if (py < 0) py += H;
        x.save(); x.translate(px, py); x.rotate(t * (rnd(i + 4) - .5) * 5 + i); x.globalAlpha = a * (.4 + .6 * rnd(i + 5)); x.fillStyle = i % 2 ? (L as string) : (M as string); x.strokeStyle = L as string; x.beginPath();
        if (p === 'petal' || p === 'leaf' || p === 'feather') x.ellipse(0, 0, r * (p === 'feather' ? 3.5 : 2.2), r * (p === 'feather' ? .7 : 1.1), 0, 0, 7);
        else if (p === 'pixel') x.rect(-r, -r, r * 2, r * 2);
        else if (p === 'shard') path(x, [[-r * 2, 0], [0, -r], [r * 2, 0], [0, r]]);
        else if (p === 'star') for (let j = 0; j < 8; j++) { const q = j % 2 ? r * .5 : r * 2; x.lineTo(q * Math.cos(j * .785), q * Math.sin(j * .785)); }
        else if (p === 'spark') x.rect(-r * 3, -.7, r * 6, 1.4);
        else x.arc(0, 0, p === 'wisp' ? r * 2 : r, 0, 7);
        if (p === 'bubble') x.stroke(); else x.fill(); x.restore();
      }
      x.restore();
    };

    const put = (dx = 0, dy = 0, sx = 1, sy = 1, rot = 0, al = 1) => { x.save(); x.globalAlpha = clamp(al); x.translate(230 + dx, 108 + dy); x.rotate(rot); x.scale(sx, sy); x.drawImage(off, -230, -108, W, H); x.restore(); };
    
    const strips = (u: number, kind: string) => {
      const cw = kind === 'melt' ? 10 : 23, ch = kind === 'melt' ? H : 22;
      for (let i = 0; i * cw < W; i++) for (let j = 0; j * ch < H; j++) {
        const n = i * 31 + j, a = rnd(n), b = rnd(n + 7); let dx = 0, dy = 0, rot = 0, al = 1 - u;
        if (kind === 'shatter') { dx = (i * cw - 220) * u * (.3 + a); dy = (-60 * b) * u + 260 * u * u; rot = (a - .5) * 5 * u; }
        if (kind === 'pixel') { al = a < u ? 0 : 1; dx = (a - .5) * 20 * u; }
        if (kind === 'melt') { dy = u * u * (60 + 140 * a); }
        if (kind === 'burn') { dy = -u * 70 * b; al = clamp((i / 20 - u * 1.5) * 3 + a); }
        x.save(); x.globalAlpha = clamp(al); x.translate(i * cw + cw / 2 + dx, j * ch + ch / 2 + dy); x.rotate(rot);
        if (kind === 'shatter') { path(x, [[-cw / 2, -ch / 2], [cw / 2 + 1, -ch / 2 + a * 6], [-cw / 2 + b * 8, ch / 2 + 1]]); x.save(); x.clip(); x.drawImage(off, i * cw * S, j * ch * S, cw * S, ch * S, -cw / 2, -ch / 2, cw, ch); x.restore(); path(x, [[cw / 2, -ch / 2 + a * 6], [cw / 2, ch / 2], [-cw / 2 + b * 8, ch / 2]]); x.clip(); }
        x.drawImage(off, i * cw * S, j * ch * S, cw * S, ch * S, -cw / 2, -ch / 2, cw + .6, ch + .6); x.restore();
      }
    };

    const enter = (e: string, k: number) => {
      const q = out(k), r = 1 - q;
      if (e === 'comet' || e === 'slide') put(r * 480);
      else if (e === 'drop') put(0, -200 * (1 - back(k)));
      else if (e === 'zoom') put(0, 0, 1 + r * 2, 1 + r * 2, 0, q);
      else if (e === 'open') { x.save(); x.beginPath(); x.rect(230 - 240 * q, 0, 480 * q, H); x.clip(); put(); x.restore(); }
      else if (e === 'portal') put(0, 0, q, Math.max(.03, clamp(k * 2 - 1)), 0, 1);
      else if (e === 'fade') put(0, r * 30, 1 + r * .15, 1, 0, k);
      else if (e === 'flip') put(0, 0, 1, Math.cos(r * 9) * q + .001);
      else if (e === 'spin') put(0, 0, q, q, r * 7);
      else if (e === 'slash') { for (const s of [0, 1]) { x.save(); x.beginPath(); x.rect(0, s * 108, W, 108); x.clip(); put((s ? -1 : 1) * r * 480); x.restore(); } }
      else if (e === 'pixel') { strips(1 - k, 'pixel'); }
    };

    const leave = (e: string, u: number) => {
      if (['shatter', 'pixel', 'melt', 'burn'].includes(e)) strips(u, e);
      else if (e === 'lift') put(0, -u * u * 180, 1, 1, 0, 1 - u);
      else if (e === 'slide') put(-u * u * 560);
      else if (e === 'blink') put(0, 0, 1 + u * .3, Math.max(.02, 1 - u * 1.3), 0, Math.sin(u * 40) > 0 ? 1 - u : 0);
      else if (e === 'collapse') put(0, 0, 1 - u, 1 - u, u * 5);
      else if (e === 'smoke') put(Math.sin(u * 9) * 8, -u * 40, 1 + u * .3, 1 + u * .3, 0, 1 - u);
      else if (e === 'split') { for (const s of [-1, 1]) { x.save(); x.translate(s * u * u * 260, s * u * 30); x.beginPath(); path(x, s < 0 ? [[0, 0], [270, 0], [190, H], [0, H]] : [[270, 0], [W, 0], [W, H], [190, H]]); x.clip(); x.globalAlpha = 1 - u; x.drawImage(off, 0, 0, W, H); x.restore(); } }
    };

    const draw = (t: number) => {
      x.setTransform(S, 0, 0, S, 0, 0); x.clearRect(0, 0, W, H); const end = 3.6;
      banner(Math.min(Math.max(t, th[6] === 'comet' ? .45 : t + .3), end));
      const e = th[6] as string;
      if (e === 'comet' && t < .45) {
        const hx = 520 - 440 * Math.pow(t / .45, 2);
        x.fillStyle = lg(x, hx, 0, hx + 200, 0, [th[1] as string, th[2] as string, (th[2] as string) + '00']);
        x.shadowColor = th[2] as string; x.shadowBlur = 30; path(x, [[hx, 108], [hx + 30, 94], [hx + 220, 108], [hx + 30, 122]]); x.fill(); x.shadowBlur = 0;
      }
      else if (t < .55 && e !== 'comet') enter(e, t / .55);
      else if (t > end) leave(th[7] as string, clamp((t - end) / .9));
      else put();
      particles(t, out((t - .3) * 2) * (1 - clamp((t - end) / .9)));
      const u = t - (e === 'comet' ? .45 : .45);
      if (u > 0 && u < .3) {
        const q = x.createRadialGradient(82, 108, 0, 82, 108, 180);
        q.addColorStop(0, '#fff'); q.addColorStop(1, (th[2] as string) + '00');
        x.globalAlpha = .8 * (1 - u / .3); x.fillStyle = q; x.fillRect(0, 0, W, H); x.globalAlpha = 1;
      }
    };

    const loop = (n: number) => {
      draw(((n - t0) / 1000) % 4.8);
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(animId);
  }, [themeIndex, appName, titleText, messageText]);

  return (
    <div className="w-full max-w-[460px] mx-auto overflow-hidden rounded-2xl border border-[#2a2442] shadow-2xl bg-[#070b12]">
      <canvas ref={canvasRef} className="w-full h-auto block" />
    </div>
  );
}

function hexToRgba(hex: string, alpha: number): string {
  let c = hex.replace('#', '');
  if (c.length === 3) c = c.split('').map(char => char + char).join('');
  let num = parseInt(c, 16);
  if (isNaN(num)) num = 151221;
  return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
}

// Helper for useEffect_
function useEffect_(effect: EffectCallback, deps?: DependencyList) {
  React.useEffect(effect, deps);
}
type EffectCallback = Parameters<typeof React.useEffect>[0];
type DependencyList = Parameters<typeof React.useEffect>[1];
