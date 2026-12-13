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

const F = `crystal,snow,❄|Glacier,effdff,3cc8f0,06304f|Amethyst,fbeaff,c04cf0,2e0745|Emerald Ice,e2fff0,22d98a,043a26|Ruby Frost,ffe4ea,ff3d6e,3d0314
flame,ember,♨|Inferno,fff2b0,ff6a00,3a0800|Blue Flame,e0f7ff,1f8bff,041450|Ghost Fire,eaffea,3dff8f,03301c|Purple Hellfire,ffe0ff,b02bff,1f0440
bolt,spark,ϟ|Thunder God,e8f6ff,3d8bff,07103a|Golden Storm,fffbe0,ffc400,3a2600|Red Lightning,ffe0e0,ff2a3a,330006|Violet Volt,f3e6ff,9a5cff,160636
wing,feather,♛|Golden Wings,fff6c8,f0b323,3d2800|Angel,ffffff,a9d8ff,1c3252|Fallen Angel,ffd9d9,d3122c,120306|Phoenix,fff0c4,ff7a18,4a1200
rays,dust,☀|Solar Flare,fffbe0,ffb000,5a1d00|Moonlight,ffffff,8fb8ff,101d45|Pharaoh,fff0c0,d99a1e,10243f|Nova,ffe8fb,ff4fd8,3a0535
horn,ember,♆|Dragon Scale,d9ffe8,12b76a,052b1c|Red Dragon,ffe2d0,e8341c,2d0500|Frost Dragon,f0fdff,45d6ff,08243f|Shadow Dragon,e6dcff,7a46e0,0d0620
blade,shard,⚔|Samurai,fff1ea,ff4b3a,141018|Blood Moon,ffd0d0,e0122f,2a0008|Silver Katana,ffffff,aab8c8,161c26|Jade Blade,e4fff6,00c795,06291f
drip,bubble,☣|Toxic,eaffb0,69e01c,0c2a02|Lava Drip,ffe9a8,ff5a00,2b0700|Candy Melt,fff0fa,ff5fb8,45082c|Ink Splash,dbe8ff,3a5bff,05082a
flower,petal,✿|Sakura,fff0f6,ff7fb0,4a0f2b|Sunflower,fffbd6,ffc61a,3a2a00|Blue Lotus,e6f4ff,4aa8ff,06244a|Lavender,f6ecff,ae7bff,23103f
vine,leaf,❦|Jungle,f0ffd6,57a82c,132a0b|Autumn,ffe9c7,e0781c,331503|Rose Vine,ffe3e8,e3244f,2c0610|Mystic Forest,dcfff7,19c2a3,042a28
orbit,star,✦|Galaxy,f1e6ff,8a4dff,140833|Saturn,fff0d8,e8a95a,241505|Nebula,ffe6f7,ff3fa4,240526|Atom,e0ffff,19e0ff,04232e
circuit,pixel,⌘|Cyber Pixel,d8fffb,00e5d0,062b33|Matrix,dcffdc,22ff55,02230a|Hacker Red,ffe0e0,ff3344,21040a|Techno Gold,fff6d0,ffbf1f,221a05
wave,bubble,≋|Ocean Wave,e0fbff,1e9fd8,032747|Sunset Sea,ffead6,ff7a59,331244|Deep Abyss,d6e6ff,2b59c3,03081f|Mint Tide,eafff8,2fd9b0,053a35
smoke,wisp,☠|Phantom,e9f0ff,7b86b8,10121f|Poison Mist,eeffd0,8fd12a,14210a|Crimson Fog,ffdede,c0253a,1c0509|Spirit,e4fbff,4fd9e8,08262c
gear,spark,⚙|Steampunk,ffe6c2,c2772e,2b1606|Iron Forge,f0f2f5,8e9bab,161b22|Clockwork Gold,fff3c4,d8a520,2a1d02|Nitro,d9f4ff,1fb6ff,061e33
heart,heart,♥|Love Burst,fff0f3,ff3b6b,470619|Pink Dream,fff5fc,ff8ad1,4b1240|Golden Heart,fff7d6,ffb627,3d2303|Neon Love,f7e6ff,d13bff,25033a
butterfly,dust,❀|Butterfly,fff0fb,ff6ad5,2d0a3a|Morpho,e0f5ff,139cff,031c46|Monarch,fff0d0,ff8c1a,2a1000|Fairy,f0fff0,6dffb0,0a3324
equal,note,♫|Beat Drop,f5e8ff,b14dff,1a0533|DJ Neon,e0fffb,00ffc8,01231f|Bass Fire,fff0d0,ff5e1f,2b0900|Rhythm,ffe4f4,ff2e93,2e0419
laser,pixel,◎|Laser Show,e6fff0,1dff7a,021a10|Plasma,ffe6ff,ff2ef2,1f0230|Ion Beam,e0f4ff,2aa9ff,020f2a|Red Alert,fff0e8,ff3b1f,240400
hex,star,⬢|Energy Shield,e0fbff,27c7ff,041c33|Force Field,efffd8,9dff2f,142b02|Aegis,fff4cc,ffbe2e,2b1c02|Void Shield,eee4ff,8456ff,0e0526
meteor,ember,☄|Meteor,fff0c8,ff8226,240a02|Comet Blue,e6f8ff,46c4ff,041a38|Star Fall,fffde6,ffe066,221c3d|Dark Matter,f2dcff,a234e8,0b0214
crown,confetti,♚|Royal Crown,fff6c8,f5b91e,35104f|Queen,fff0fa,ff5cc0,2a0630|Emperor,ffe9d0,e0452b,240703|Winner,effff2,2fd665,04230f
tentacle,bubble,◉|Kraken,e0fff8,12bfa8,03221f|Alien,f0ffd0,a4f01a,141f02|Demon,ffdada,ef1f3d,1f0207|Eldritch,f0e0ff,9b3df0,110322
pillar,dust,✧|Aurora,e8fff4,34e8a0,06203a|Holy Light,fffff0,ffe27a,3a2f0a|Spirit Aura,e8f1ff,6f9bff,0a1440|Dark Aura,ffe0f4,e0218a,1c0216
diamond,shard,♦|Diamond,ffffff,9fe3ff,14283c|Pink Diamond,fff5fb,ff85c8,3a0c26|Black Diamond,f4f6ff,6a7390,06070d|Gold Diamond,fffbe6,ffd24a,33230a`;

const T: any[] = [];
F.split('\n').forEach((line, f) => {
  const p = line.split('|'), h = p[0].split(',');
  p.slice(1).forEach((q, v) => {
    const a = q.split(',');
    T.push({
      f, v,
      name: a[0],
      light: '#' + a[1],
      mid: '#' + a[2],
      dark: '#' + a[3],
      L: '#' + a[1],
      M: '#' + a[2],
      D: '#' + a[3],
      o: h[0],
      p: h[1],
      s: h[2],
      symbol: h[2],
      en: ['comet','drop','zoom','open','portal','slash','slide','flip','spin','fade','pixel','bounce'][(f*5+v)%12],
      ex: ['shatter','burn','blink','lift','melt','collapse','split','slide','pixel','zoomout'][(f*3+v)%10],
      sh: (f+v)%6,
      ex2: [null,'orbit','smoke','sparkle'][v]
    });
  });
});

const NOTIFICATION_THEMES = T;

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

  // Content Toggles State
  const [showIcon, setShowIcon] = useState(true);
  const [showAppName, setShowAppName] = useState(true);
  const [showTitle, setShowTitle] = useState(true);
  const [showMessage, setShowMessage] = useState(true);

  // Element Sizes State
  const [iconSize, setIconSize] = useState(36);
  const [appNameSize, setAppNameSize] = useState(11);
  const [titleSize, setTitleSize] = useState(11);
  const [messageSize, setMessageSize] = useState(10);

  // Design Editor State
  const [bgColor, setBgColor] = useState('#151221');
  const [bgOpacity, setBgOpacity] = useState(90);
  const [cornerRadius, setCornerRadius] = useState(16);
  const [borderStyle, setBorderStyle] = useState<'none' | 'outline' | 'glow' | 'double'>('glow');
  const [cardWidth, setCardWidth] = useState<'standard' | 'full'>('standard');
  const [cardScale, setCardScale] = useState(100);
  const [glowIntensity, setGlowIntensity] = useState(80);

  // Animation Stage Editor State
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
              showIcon={showIcon}
              showAppName={showAppName}
              showTitle={showTitle}
              showMessage={showMessage}
              iconSize={iconSize}
              appNameSize={appNameSize}
              titleSize={titleSize}
              messageSize={messageSize}
              bgColor={bgColor}
              bgOpacity={bgOpacity}
              cornerRadius={cornerRadius}
              borderStyle={borderStyle}
              cardScale={cardScale / 100}
              glowIntensity={glowIntensity}
            />
          </div>
        )}
      </div>

      {/* FULL-SCREEN LAYOUT */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-4 flex flex-col lg:flex-row gap-6 items-start">
        
        {/* LEFT / CENTER: Inline Live Preview & Active Editor */}
        <div className="flex-1 w-full space-y-4">
          
          {/* Inline Live Preview Card */}
          <div className="w-full max-w-md mx-auto space-y-2">
            <NotificationCanvasPlayer
              themeIndex={selectedThemeIndex}
              appName={appName}
              titleText={titleText}
              messageText={messageText}
              showIcon={showIcon}
              showAppName={showAppName}
              showTitle={showTitle}
              showMessage={showMessage}
              iconSize={iconSize}
              appNameSize={appNameSize}
              titleSize={titleSize}
              messageSize={messageSize}
              bgColor={bgColor}
              bgOpacity={bgOpacity}
              cornerRadius={cornerRadius}
              borderStyle={borderStyle}
              cardScale={cardScale / 100}
              glowIntensity={glowIntensity}
            />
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

                <div className="pt-2 border-t border-[#2a2442]">
                  <label className="block text-[11px] font-medium text-slate-300 mb-2">Visible Elements</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <label className="flex items-center gap-2 cursor-pointer bg-[#0e0c14] p-2 rounded-lg border border-[#2a2442] text-xs text-slate-300">
                      <input type="checkbox" checked={showIcon} onChange={e => setShowIcon(e.target.checked)} className="accent-purple-500" />
                      <span>App Icon</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer bg-[#0e0c14] p-2 rounded-lg border border-[#2a2442] text-xs text-slate-300">
                      <input type="checkbox" checked={showAppName} onChange={e => setShowAppName(e.target.checked)} className="accent-purple-500" />
                      <span>App Name</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer bg-[#0e0c14] p-2 rounded-lg border border-[#2a2442] text-xs text-slate-300">
                      <input type="checkbox" checked={showTitle} onChange={e => setShowTitle(e.target.checked)} className="accent-purple-500" />
                      <span>Title</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer bg-[#0e0c14] p-2 rounded-lg border border-[#2a2442] text-xs text-slate-300">
                      <input type="checkbox" checked={showMessage} onChange={e => setShowMessage(e.target.checked)} className="accent-purple-500" />
                      <span>Message</span>
                    </label>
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

            {/* TAB 2: DESIGN EDITOR */}
            {activeEditorTab === 'design' && (
              <div className="space-y-4">
                <div className="space-y-2 p-3 bg-purple-950/40 border border-purple-500/30 rounded-xl">
                  <span className="text-xs font-bold text-purple-200 block mb-2">Element Sizing & Scale</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-[11px]">Card Scale</span>
                      <div className="flex items-center gap-2">
                        <input type="range" min="70" max="130" value={cardScale} onChange={e => setCardScale(Number(e.target.value))} className="w-24 accent-purple-500 cursor-pointer" />
                        <span className="text-[10px] font-mono text-purple-400 w-8">{cardScale}%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-[11px]">Glow Intensity</span>
                      <div className="flex items-center gap-2">
                        <input type="range" min="0" max="150" value={glowIntensity} onChange={e => setGlowIntensity(Number(e.target.value))} className="w-24 accent-purple-500 cursor-pointer" />
                        <span className="text-[10px] font-mono text-purple-400 w-8">{glowIntensity}%</span>
                      </div>
                    </div>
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

interface NotificationCanvasPlayerProps {
  themeIndex: number;
  appName: string;
  titleText: string;
  messageText: string;
  showIcon: boolean;
  showAppName: boolean;
  showTitle: boolean;
  showMessage: boolean;
  iconSize: number;
  appNameSize: number;
  titleSize: number;
  messageSize: number;
  bgColor: string;
  bgOpacity: number;
  cornerRadius: number;
  borderStyle: string;
  cardScale: number;
  glowIntensity: number;
}

function NotificationCanvasPlayer({
  themeIndex,
  appName,
  titleText,
  messageText,
  showIcon,
  showAppName,
  showTitle,
  showMessage,
  iconSize,
  appNameSize,
  titleSize,
  messageSize,
  bgColor,
  bgOpacity,
  cornerRadius,
  borderStyle,
  cardScale,
  glowIntensity
}: NotificationCanvasPlayerProps) {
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

    const th = T[themeIndex] || T[0];
    let t0 = performance.now();
    let animId: number;

    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const out = (v: number) => 1 - Math.pow(1 - clamp(v), 3);
    const back = (v: number) => { v = clamp(v) - 1; return 1 + v * v * (2.7 * v + 1.7); };
    const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
    const path = (o: CanvasRenderingContext2D, p: number[][]) => { o.beginPath(); p.forEach((q, i) => i ? o.lineTo(q[0], q[1]) : o.moveTo(q[0], q[1])); o.closePath(); };
    const lg = (o: CanvasRenderingContext2D, a: number, b: number, d: number, e: number, s: string[]) => { const l = o.createLinearGradient(a, b, d, e); s.forEach((q, i) => l.addColorStop(i / (s.length - 1), q)); return l; };
    const dot = (px: number, py: number, r: number) => { g.beginPath(); g.arc(px, py, Math.max(0, r), 0, 7); g.fill(); };

    const fit = (s: string, max: number) => { s = String(s || '').replace(/\s+/g, ' '); if (g.measureText(s).width <= max) return s; while (s && g.measureText(s + '…').width > max) s = s.slice(0, -1); return s + '…'; };

    const ornament = (o: string, t: number) => {
      var k = back((t - .5) / .5), L = th.L, M = th.M, D = th.D; g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
      const rot3D = (px: number, py: number, pz: number, angle: number) => {
        const rad = angle, cos = Math.cos(rad), sin = Math.sin(rad), x1 = px * cos - pz * sin, z1 = px * sin + pz * cos;
        return { x: x1 + 230, y: py + 110, z: z1 };
      };
      g.save(); g.strokeStyle = M + 'aa'; g.lineWidth = 1.5; g.shadowColor = M; g.shadowBlur = 18 * (glowIntensity / 100);
      var angle = t * 2.5, size = 35 * k;
      var pts = [[-size,-size,-size],[size,-size,-size],[size,size,-size],[-size,size,-size],[-size,-size,size],[size,-size,size],[size,size,size],[-size,size,size]].map(p => rot3D(p[0], p[1], p[2], angle));
      var edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
      edges.forEach(e => { var p1 = pts[e[0]], p2 = pts[e[1]]; g.beginPath(); g.moveTo(p1.x, p1.y); g.lineTo(p2.x, p2.y); g.stroke() });
      g.restore();
      g.save(); g.translate(230, 110); g.rotate(t * 1.5); g.strokeStyle = L; g.lineWidth = 2; g.shadowColor = L; g.shadowBlur = 20 * (glowIntensity / 100); g.beginPath(); g.ellipse(0, 0, Math.max(0.01, 90 * k), Math.max(0.01, 35 * k), t, 0, 6.28); g.stroke(); g.restore();
      g.restore();
    };

    const banner = (t: number) => {
      var L = th.L, M = th.M, D = th.D;
      g.setTransform(S, 0, 0, S, 0, 0);
      g.clearRect(0, 0, W, H); // 100% transparent boxless background

      g.save();
      g.translate(230, 110);
      g.scale(cardScale * 0.9, cardScale * 0.9);
      g.translate(-230, -110);

      if (th.ex2 && th.ex2 !== th.o) ornament(th.ex2, t);
      ornament(th.o, t);

      // Glowing App Icon on Left
      if (showIcon) {
        var k = back((t - .4) / .4);
        g.save();
        g.translate(85, 110);
        g.scale(k * (iconSize / 36), k * (iconSize / 36));
        var hex = (r: number) => Array.from({ length: 6 }, (_, i) => [r * Math.cos(i * 1.047 - 1.571), r * Math.sin(i * 1.047 - 1.571)]);
        g.shadowColor = M;
        g.shadowBlur = 26 * (glowIntensity / 100);
        g.fillStyle = lg(g, -30, -30, 30, 30, [L, M, D]);
        path(g, hex(36));
        g.fill();
        g.shadowBlur = 0;
        g.fillStyle = D;
        path(g, hex(28));
        g.fill();
        g.fillStyle = L;
        g.font = '32px sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(th.s, 0, 1);
        g.restore();
      }

      // Floating Kinetic Text with high-contrast neon drop shadows
      g.save();
      g.globalAlpha = out(t / 0.4);
      g.shadowColor = '#000000ff';
      g.shadowBlur = 10 * (glowIntensity / 100);

      let textYOffset = 88;
      if (showAppName) {
        g.font = `800 ${appNameSize}px sans-serif`;
        g.fillStyle = M;
        g.fillText(fit(String(appName).toUpperCase(), 260), 140, textYOffset);
        textYOffset += 20;
      }
      if (showTitle) {
        g.font = `italic 900 ${titleSize + 7}px sans-serif`;
        g.fillStyle = L;
        g.fillText(fit(titleText, 270), 140, textYOffset);
        textYOffset += 22;
      }
      if (showMessage) {
        g.font = `600 ${messageSize + 3}px sans-serif`;
        g.fillStyle = '#ffffff';
        g.fillText(fit(messageText, 270), 140, textYOffset);
      }
      g.restore();
      g.restore();
    };

    const put = (dx = 0, dy = 0, sx = 1, sy = 1, rot = 0, al = 1) => { x.save(); x.globalAlpha = clamp(al); x.translate(230 + dx, 110 + dy); x.rotate(rot); x.scale(sx, sy); x.drawImage(off, -230, -110, W, H); x.restore(); };

    const draw = (t: number) => {
      x.setTransform(S, 0, 0, S, 0, 0); x.clearRect(0, 0, W, H);
      banner(Math.min(t + .3, 3.6));
      put();
    };

    const loop = (n: number) => {
      draw(((n - t0) / 1000) % 4.8);
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(animId);
  }, [themeIndex, appName, titleText, messageText, showIcon, showAppName, showTitle, showMessage, iconSize, appNameSize, titleSize, messageSize, bgColor, bgOpacity, cornerRadius, borderStyle, cardScale, glowIntensity]);

  return (
    <div className="w-full max-w-[460px] mx-auto">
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
