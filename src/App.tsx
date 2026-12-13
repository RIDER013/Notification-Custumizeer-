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

    const th = T[themeIndex];
    let t0 = performance.now();
    let animId: number;

    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const out = (v: number) => 1 - Math.pow(1 - clamp(v), 3);
    const back = (v: number) => { v = clamp(v) - 1; return 1 + v * v * (2.7 * v + 1.7); };
    const rnd = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
    const path = (o: CanvasRenderingContext2D, p: number[][]) => { o.beginPath(); p.forEach((q, i) => i ? o.lineTo(q[0], q[1]) : o.moveTo(q[0], q[1])); o.closePath(); };
    const lg = (o: CanvasRenderingContext2D, a: number, b: number, d: number, e: number, s: string[]) => { const l = o.createLinearGradient(a, b, d, e); s.forEach((q, i) => l.addColorStop(i / (s.length - 1), q)); return l; };
    const dot = (px: number, py: number, r: number) => { g.beginPath(); g.arc(px, py, Math.max(0, r), 0, 7); g.fill(); };

    const spike = (px: number, py: number, a: number, len: number, w: number, k: number, curve: number) => {
      if (k <= 0) return;
      g.save(); g.translate(px, py); g.rotate(a * Math.PI / 180); g.scale(k, Math.min(k, 1));
      g.fillStyle = lg(g, 0, 0, len, 0, [th.D, th.M, th.L]); g.shadowColor = th.M; g.shadowBlur = 14 * (glowIntensity / 100);
      g.beginPath(); g.moveTo(-4, -w); g.quadraticCurveTo(len * .5, -w - curve, len, 0); g.quadraticCurveTo(len * .5, w * .6 - curve, -4, w); g.closePath(); g.fill(); g.restore();
    };
    const heart = (px: number, py: number, r: number) => { g.beginPath(); g.moveTo(px, py + r); g.bezierCurveTo(px - r * 1.8, py - r * .2, px - r * .8, py - r * 1.5, px, py - r * .5); g.bezierCurveTo(px + r * .8, py - r * 1.5, px + r * 1.8, py - r * .2, px, py + r); g.fill(); };

    const ornament = (o: string, t: number) => {
      var k = back((t - .5) / .5), L = th.L, M = th.M, D = th.D; g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
      var around = (n: number, len: number, w: number, curve: number, anim?: boolean) => {
        for (var i = 0; i < n; i++) {
          var top = i < n / 2, j = i % (n / 2), px = 130 + j * (260 / (n / 2 - 1));
          spike(px, top ? 84 : 134, (top ? -90 : 90) + (j - n / 4) * 9, len * (.6 + rnd(i + th.v * 31) * .7) * (anim ? 1 + .3 * Math.sin(t * 11 + i * 2) : 1), w, back((t - .5 - i * .02) / .4), curve);
        }
        [150, 180, 212].forEach(a => spike(84, 108, a, len + 22, w + 3, k, curve));
      };
      if (o === 'crystal') around(14, 36, 10, 0);
      if (o === 'flame') around(18, 34, 11, 14, true);
      if (o === 'horn') around(10, 38, 12, 22);
      if (o === 'blade') { [[-168, 95, 92], [168, 95, 92], [-12, 80, 390], [12, 80, 390], [-30, 55, 390], [210, 60, 92]].forEach(a => spike(a[2], 108, a[0], a[1], 7, k, 6)); }
      if (o === 'wing') { [-1, 1].forEach(s => { for (var r = 0; r < 2; r++) for (var i = 0; i < 7; i++) { var flap = Math.sin(t * 4) * 6; spike(s < 0 ? 92 : 392, 100 + i * 4 + r * 3, s < 0 ? 228 - i * 12 + flap : -48 + i * 12 - flap, (82 - i * 8) * (1 - r * .35), 7, back((t - .45 - i * .04 - r * .1) / .4), s * -10); } }); }
      if (o === 'rays') { g.translate(82, 108); g.rotate(t * .5); for (var i = 0; i < 20; i++) spike(0, 0, i * 18, i % 2 ? 50 : 72, 5, k, 0); }
      if (o === 'bolt') { g.shadowColor = M; g.shadowBlur = 18 * (glowIntensity / 100); var f = Math.floor(t * 14); for (var b = 0; b < 8; b++) { if (rnd(f + b * 9) < .3) continue; var sx = 96 + b * 42, s = b % 2 ? 1 : -1, sy = s < 0 ? 84 : 134; g.strokeStyle = b % 3 ? L : M; g.lineWidth = 1.5 + rnd(b + f) * 2.5; g.beginPath(); g.moveTo(sx, sy); for (var i = 1; i < 6; i++) g.lineTo(sx + (rnd(f * 7 + b * 11 + i) - .5) * 40, sy + s * i * 10 * k); g.stroke(); } }
      if (o === 'drip') { g.fillStyle = M; g.shadowColor = M; g.shadowBlur = 12 * (glowIntensity / 100); for (var i = 0; i < 13; i++) { var px = 108 + i * 22, l = (12 + rnd(i) * 30) * out((t - .6) / 1.2) * (1 + .15 * Math.sin(t * 3 + i)); g.beginPath(); (g as any).roundRect(px - 4, 126, 8, l, 4); g.fill(); dot(px, 126 + l, 5.5); if (i % 2) dot(px, 84, 7 * k + Math.sin(t * 4 + i) * 2); } }
      if (o === 'flower' || o === 'vine') { g.strokeStyle = M; g.lineWidth = 3; [80, 138].forEach(y => { g.beginPath(); for (var i = 0; i <= 320 * out((t - .5) / .8); i += 8) g.lineTo(80 + i, y + Math.sin(i / 22 + (y > 100 ? 3 : 0)) * 8); g.stroke(); });
        for (var i = 0; i < 14; i++) { var px = 92 + i * 24, py = (i % 2 ? 138 : 80) + Math.sin((px - 80) / 22 + (i % 2 ? 3 : 0)) * 8, s = back((t - .7 - i * .05) / .4) * (7 + rnd(i) * 6); if (s <= 0) continue; g.save(); g.translate(px, py); g.rotate(t * .4 + i); g.fillStyle = o === 'vine' ? M : L; var n = o === 'vine' ? 2 : 6; for (var p = 0; p < n; p++) { g.rotate(6.283 / n); g.beginPath(); g.ellipse(s, 0, s, s * .45, 0, 0, 7); g.fill(); } g.fillStyle = o === 'vine' ? L : M; dot(0, 0, s * .35); g.restore(); } }
      if (o === 'orbit') { g.shadowColor = M; g.shadowBlur = 14 * (glowIntensity / 100); for (var i = 0; i < 3; i++) { var rx = (176 + i * 14) * out((t - .4) / .6), ry = 34 + i * 10, tl = (i - 1) * .07; g.strokeStyle = M; g.lineWidth = 1.5; g.beginPath(); g.ellipse(236, 108, rx, ry, tl, 0, 7); g.stroke(); var a = t * (2 + i) + i * 2, px = rx * Math.cos(a), py = ry * Math.sin(a); g.fillStyle = L; dot(236 + px * Math.cos(tl) - py * Math.sin(tl), 108 + px * Math.sin(tl) + py * Math.cos(tl), 5); } }
      if (o === 'circuit') { g.strokeStyle = M; g.fillStyle = L; g.shadowColor = M; g.shadowBlur = 10 * (glowIntensity / 100); g.lineWidth = 2; for (var i = 0; i < 14; i++) { var px = 106 + i * 21, s = i % 2 ? 1 : -1, y = s < 0 ? 82 : 136, h = (14 + rnd(i + th.v) * 30) * out((t - .5 - i * .03) / .5), e = px + (rnd(i + 3) - .5) * 30; g.beginPath(); g.moveTo(px, y); g.lineTo(px, y + s * h * .5); g.lineTo(e, y + s * h); g.stroke(); if (h > 2) g.fillRect(e - 3, y + s * h - 3, 6, 6); } }
      if (o === 'wave') { for (var i = 0; i < 3; i++) { g.fillStyle = [D, M, L][i] + 'aa'; g.beginPath(); g.moveTo(66, 140); for (var px = 66; px <= 420; px += 6) g.lineTo(px, 152 - i * 9 - k * 8 + Math.sin(px / 26 + t * (3 + i) + i * 2) * 10); g.lineTo(420, 124); g.lineTo(66, 124); g.fill(); }
        g.fillStyle = M; for (var i = 0; i < 8; i++) { g.beginPath(); g.arc(130 + i * 36, 83, Math.max(0, (11 + Math.sin(t * 4 + i) * 6) * k), 3.14, 6.28); g.fill(); } }
      if (o === 'smoke') { for (var i = 0; i < 30; i++) { var px = 80 + rnd(i) * 320, u = (t * .5 + rnd(i + 50)) % 1, py = 132 - u * 80 + rnd(i + 9) * 20, r = 12 + u * 24, q = g.createRadialGradient(px, py, 0, px, py, r); q.addColorStop(0, M + '99'); q.addColorStop(1, M + '00'); g.globalAlpha = (1 - u) * out(t - .4); g.fillStyle = q; g.fillRect(px - r, py - r, 2 * r, 2 * r); } g.globalAlpha = 1; }
      if (o === 'gear') { var gear = (px: number, py: number, r: number, d: number) => { g.save(); g.translate(px, py); g.rotate(t * d); g.scale(k, k); g.fillStyle = lg(g, -r, -r, r, r, [L, M, D]); g.beginPath(); for (var i = 0; i < 48; i++) { var a = i / 48 * 6.283, q = i % 4 < 2 ? r : r * .8; g.lineTo(q * Math.cos(a), q * Math.sin(a)); } g.closePath(); g.arc(0, 0, r * .35, 0, 7, true); g.fill(); g.restore(); }; gear(82, 108, 56, .8); gear(396, 84, 30, -1.5); gear(364, 142, 20, 2); gear(140, 76, 18, -2); }
      if (o === 'heart') { g.shadowColor = M; g.shadowBlur = 14 * (glowIntensity / 100); for (var i = 0; i < 14; i++) { var top = i < 7, px = 120 + (i % 7) * 47, s = back((t - .5 - i * .04) / .4) * (8 + rnd(i) * 8) * (1 + .18 * Math.sin(t * 7 + i)); g.fillStyle = i % 2 ? L : M; if (s > 0) heart(px, (top ? 76 : 142) + Math.sin(t * 3 + i) * 4, s); } g.fillStyle = M; if (k > 0) heart(82, 104, 44 * k * (1 + .07 * Math.sin(t * 8))); }
      if (o === 'butterfly') { g.shadowColor = M; g.shadowBlur = 12 * (glowIntensity / 100); [[96, 68], [402, 76], [370, 150], [150, 152], [280, 62]].forEach((p, i) => { var s = back((t - .5 - i * .12) / .5); if (s <= 0) return; g.save(); g.translate(p[0] + Math.sin(t * 2 + i) * 8, p[1] + Math.cos(t * 3 + i) * 6); g.scale(s, s); g.rotate(Math.sin(t + i) * .4); var f = .35 + .65 * Math.abs(Math.sin(t * 9 + i)); [-1, 1].forEach(d => { g.fillStyle = M; g.beginPath(); g.ellipse(d * 11 * f, -5, 12 * f, 10, d * .5, 0, 7); g.fill(); g.fillStyle = L; g.beginPath(); g.ellipse(d * 8 * f, 7, 8 * f, 7, -d * .5, 0, 7); g.fill(); }); g.fillStyle = D; g.fillRect(-1.5, -10, 3, 22); g.restore(); }); }
      if (o === 'equal') { g.shadowColor = M; g.shadowBlur = 10 * (glowIntensity / 100); for (var i = 0; i < 30; i++) { var px = 106 + i * 10, h = (6 + Math.abs(Math.sin(t * (6 + rnd(i) * 6) + i)) * 34) * k; if (h <= 0) continue; g.fillStyle = lg(g, 0, 82 - h, 0, 82, [L, M]); g.fillRect(px, 82 - h, 6, h); g.fillStyle = lg(g, 0, 136, 0, 136 + h * .7, [M, D]); g.fillRect(px, 136, 6, h * .7); } }
      if (o === 'laser') { g.shadowColor = M; g.shadowBlur = 16 * (glowIntensity / 100); for (var i = 0; i < 10; i++) { var a = Math.sin(t * (1 + i * .17) + i) * .9 + (i % 2 ? -1.57 : 1.57), len = 90 * k; g.strokeStyle = i % 3 ? M : L; g.lineWidth = 2; g.beginPath(); g.moveTo(130 + i * 28, 108); g.lineTo(130 + i * 28 + Math.cos(a) * len, 108 + Math.sin(a) * len); g.stroke(); } g.strokeStyle = L; g.lineWidth = 3; for (var r = 0; r < 2; r++) { g.beginPath(); g.arc(82, 108, Math.max(0, (44 + r * 9) * k), t * (r ? -3 : 3), t * (r ? -3 : 3) + 4); g.stroke(); } }
      if (o === 'hex') { g.shadowColor = M; g.shadowBlur = 10 * (glowIntensity / 100); g.lineWidth = 2; for (var i = 0; i < 26; i++) { var top = i < 13, px = 96 + (i % 13) * 27, py = (top ? 78 : 140) + (i % 2 ? 0 : top ? -13 : 13), r = 14 * back((t - .45 - (i % 13) * .04) / .4), al = .35 + .65 * Math.abs(Math.sin(t * 3 - i * .6)); if (r <= 0) continue; g.globalAlpha = al; g.strokeStyle = M; g.beginPath(); for (var j = 0; j < 6; j++) g.lineTo(px + r * Math.cos(j * 1.047), py + r * Math.sin(j * 1.047)); g.closePath(); g.stroke(); } g.globalAlpha = 1; }
      if (o === 'meteor') { for (var i = 0; i < 16; i++) { var u = (t * (.8 + rnd(i)) + rnd(i + 4)) % 1, px = 440 - u * 400 + rnd(i + 7) * 40, py = 30 + rnd(i + 2) * 150 + u * 30; g.globalAlpha = Math.sin(u * 3.14) * out(t - .4); g.strokeStyle = lg(g, px, py, px + 55, py - 6, [L, M + '00']); g.lineWidth = 2 + rnd(i) * 4; g.beginPath(); g.moveTo(px, py); g.lineTo(px + 55, py - 6); g.stroke(); g.fillStyle = L; dot(px, py, 2 + rnd(i) * 3); } g.globalAlpha = 1; }
      if (o === 'crown') { g.shadowColor = M; g.shadowBlur = 16 * (glowIntensity / 100); g.save(); g.translate(82, 76); g.scale(k, k); g.fillStyle = lg(g, 0, -30, 0, 8, [L, M]); path(g, [[-30, 6], [-36, -26], [-15, -10], [0, -36], [15, -10], [36, -26], [30, 6]]); g.fill(); g.fillStyle = D; dot(0, -4, 5); dot(-18, -2, 3); dot(18, -2, 3); g.restore(); for (var i = 0; i < 9; i++) spike(140 + i * 30, 84, -90, 20 + (i % 2) * 14, 6, back((t - .6 - i * .04) / .4), 0); [-1, 1].forEach(s => { for (var i = 0; i < 4; i++) spike(s < 0 ? 90 : 396, 116, s < 0 ? 170 - i * 18 : 10 + i * 18, 60 - i * 8, 6, k, s * 8); }); }
      if (o === 'tentacle') { g.shadowColor = M; g.shadowBlur = 10 * (glowIntensity / 100); for (var i = 0; i < 10; i++) { var top = i < 5, px = 130 + (i % 5) * 65, py = top ? 86 : 132, dir = top ? -1 : 1, gr = out((t - .5 - i * .05) / .7); for (var j = 0; j < 22; j++) { if (j / 22 > gr) break; var sx = px + Math.sin(j * .28 + t * 4 + i) * j * .9, sy = py + dir * j * 2.3; g.fillStyle = j % 5 ? M : L; dot(sx, sy, 8 - j * .33); } } }
      if (o === 'pillar') { for (var i = 0; i < 18; i++) { var px = 90 + i * 19 + Math.sin(t * 2 + i) * 8, h = (45 + rnd(i + th.v) * 45) * (1 + .25 * Math.sin(t * 5 + i)) * k; if (h <= 0) continue; g.fillStyle = lg(g, 0, 108 - h, 0, 108 + h, [M + '00', (i % 3 ? M : L) + 'cc', M + '00']); g.fillRect(px, 108 - h, 9, h * 2); } }
      if (o === 'diamond') { g.shadowColor = M; g.shadowBlur = 16 * (glowIntensity / 100); [[82, 62, 17], [134, 62, 10], [192, 56, 13], [262, 62, 9], [330, 54, 15], [396, 68, 12], [432, 110, 14], [380, 160, 11], [300, 160, 14], [220, 162, 9], [142, 158, 13], [52, 112, 13]].forEach((p, i) => { var k2 = back((t - .45 - i * .05) / .4), r = p[2] * k2; if (r <= 0) return; g.save(); g.translate(p[0], p[1] + Math.sin(t * 3 + i) * 4); g.scale(Math.cos(t * 3 + i) * .45 + .65, 1); g.fillStyle = lg(g, -r, -r, r, r, [L, M, D]); path(g, [[-r, -r * .35], [-r * .55, -r * .9], [r * .55, -r * .9], [r, -r * .35], [0, r * 1.15]]); g.fill(); g.strokeStyle = L; g.lineWidth = 1; g.stroke(); path(g, [[-r, -r * .35], [r, -r * .35], [0, r * 1.15], [-r * .4, -r * .35], [0, -r * .9], [r * .4, -r * .35], [0, r * 1.15]]); g.stroke(); g.restore(); }); }
      if (o === 'sparkle') { g.fillStyle = L; g.shadowColor = M; g.shadowBlur = 10 * (glowIntensity / 100); [[104, 66], [390, 70], [420, 128], [250, 146], [180, 68], [320, 66], [60, 140]].forEach((p, i) => { var s = Math.max(0, Math.sin(t * 5 + i * 1.9)) * 11 * out(t - .6); if (s <= 0) return; path(g, [[p[0] - s, p[1]], [p[0] - 1.5, p[1] - 1.5], [p[0], p[1] - s], [p[0] + 1.5, p[1] - 1.5], [p[0] + s, p[1]], [p[0] + 1.5, p[1] + 1.5], [p[0], p[1] + s], [p[0] - 1.5, p[1] + 1.5]]); g.fill(); }); }
      g.restore();
    };

    const plate = () => {
      var cap = Array.from({ length: 40 }, (_, i) => { var a = i / 40 * 6.283, cx = Math.cos(a), cy = Math.sin(a); return [244 + Math.sign(cx) * Math.pow(Math.abs(cx), .35) * 172, 109 + Math.sign(cy) * Math.pow(Math.abs(cy), .7) * 31]; });
      return [
        [[84, 78], [398, 76], [418, 94], [386, 140], [96, 142], [70, 112]],
        [[82, 84], [120, 76], [400, 80], [428, 108], [400, 138], [90, 142]],
        [[96, 76], [424, 76], [392, 142], [64, 142]],
        cap,
        [[84, 78], [250, 82], [416, 78], [402, 109], [416, 140], [250, 136], [84, 140]],
        [[90, 78], [400, 78], [430, 109], [400, 140], [90, 140], [70, 109]]
      ][th.sh];
    };

    const fit = (s: string, max: number) => { s = String(s || '').replace(/\s+/g, ' '); if (g.measureText(s).width <= max) return s; while (s && g.measureText(s + '…').width > max) s = s.slice(0, -1); return s + '…'; };

    const banner = (t: number) => {
      var L = th.L, M = th.M, D = th.D;
      g.setTransform(S, 0, 0, S, 0, 0);
      g.clearRect(0, 0, W, H);

      g.save();
      g.translate(230, 110);
      g.scale(cardScale * 0.86, cardScale * 0.86);
      g.translate(-230, -110);

      if (th.ex2 && th.ex2 !== th.o) ornament(th.ex2, t);
      ornament(th.o, t);

      var b = plate();
      g.save();
      g.shadowColor = M;
      g.shadowBlur = 28 * (glowIntensity / 100);
      const rColor = hexToRgba(bgColor, bgOpacity / 100);
      g.fillStyle = lg(g, 0, 76, 0, 142, [rColor, D, D, rColor]);
      path(g, b);
      g.fill();
      g.restore();

      g.save();
      path(g, b);
      g.clip();
      g.fillStyle = '#0008';
      g.fillRect(104, 83, 286, 54);
      var sx = ((t * .75) % 1.6) * 420;
      g.fillStyle = lg(g, sx, 0, sx + 60, 0, ['#fff0', '#ffffff88', '#fff0']);
      path(g, [[sx, 60], [sx + 60, 60], [sx + 30, 160], [sx - 30, 160]]);
      g.fill();
      g.restore();

      if (borderStyle !== 'none') {
        g.lineWidth = borderStyle === 'double' ? 4 : 2.5;
        g.strokeStyle = lg(g, 70, 76, 414, 142, [L, M, L, M]);
        path(g, b);
        g.stroke();
      }

      if (showIcon) {
        var k = back((t - .4) / .4);
        g.save();
        g.translate(82, 109);
        g.scale(k * (iconSize / 36), k * (iconSize / 36));
        var hex = (r: number) => Array.from({ length: 6 }, (_, i) => [r * Math.cos(i * 1.047 - 1.571), r * Math.sin(i * 1.047 - 1.571)]);
        g.shadowColor = M;
        g.shadowBlur = 22 * (glowIntensity / 100);
        g.fillStyle = lg(g, -30, -30, 30, 30, [L, M, D]);
        path(g, hex(35));
        g.fill();
        g.shadowBlur = 0;
        g.fillStyle = D;
        path(g, hex(27));
        g.fill();
        g.fillStyle = L;
        g.font = '30px sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(th.s, 0, 1);
        g.restore();
      }

      g.save();
      g.globalAlpha = out((t - .65) / .3);
      g.shadowColor = '#000';
      g.shadowBlur = 6;

      let textYOffset = 95;
      if (showAppName) {
        g.font = `800 ${appNameSize}px sans-serif`;
        g.fillStyle = M;
        g.fillText(fit(String(appName).toUpperCase(), 240), 128, textYOffset);
        textYOffset += 18;
      }
      if (showTitle) {
        g.font = `italic 900 ${titleSize + 7}px sans-serif`;
        g.fillStyle = L;
        g.fillText(fit(titleText, 248), 128, textYOffset);
        textYOffset += 18;
      }
      if (showMessage) {
        g.font = `600 ${messageSize + 3}px sans-serif`;
        g.fillStyle = '#fff';
        g.fillText(fit(messageText, 248), 128, textYOffset);
      }
      g.restore();
      g.restore();
    };

    const particles = (t: number, a: number) => {
      var p = th.p, L = th.L, M = th.M; x.save();
      for (var i = 0; i < 44; i++) {
        var up = ['ember', 'bubble', 'dust', 'wisp', 'heart', 'note'].includes(p), v = 20 + rnd(i) * 40, r = 1.5 + rnd(i + 1) * 3;
        var px = 20 + rnd(i + 2) * 420 + Math.sin(t * 2 + i) * 10, py = (rnd(i + 3) * H + v * t * (up ? -1 : 1)) % H; if (py < 0) py += H;
        var al = a * (.4 + .6 * rnd(i + 5)) * clamp(Math.min(px - 10, W - 10 - px) / 55) * clamp(Math.min(py - 6, H - 6 - py) / 50); if (al <= 0 || (px > 60 && px < 410 && py > 82 && py < 140)) continue;
        x.save(); x.translate(px, py); x.rotate(p == 'heart' || p == 'note' ? Math.sin(t + i) * .3 : t * (rnd(i + 4) - .5) * 5 + i); x.globalAlpha = al; x.fillStyle = i % 2 ? L : M; x.strokeStyle = L; x.beginPath();
        if (p === 'petal' || p === 'leaf' || p === 'feather') x.ellipse(0, 0, r * (p === 'feather' ? 3.5 : 2.2), r * (p === 'feather' ? .7 : 1.1), 0, 0, 7);
        else if (p === 'pixel' || p === 'confetti') x.rect(-r, -r, r * 2, p === 'confetti' ? r * .9 : r * 2);
        else if (p === 'shard') path(x, [[-r * 2, 0], [0, -r], [r * 2, 0], [0, r]]);
        else if (p === 'star') for (var j = 0; j < 8; j++) { var q = j % 2 ? r * .5 : r * 2; x.lineTo(q * Math.cos(j * .785), q * Math.sin(j * .785)); }
        else if (p === 'spark') x.rect(-r * 3, -.7, r * 6, 1.4);
        else if (p === 'heart') { x.moveTo(0, r * 1.5); x.bezierCurveTo(-r * 3, -r * .3, -r * 1.2, -r * 2.2, 0, -r * .7); x.bezierCurveTo(r * 1.2, -r * 2.2, r * 3, -r * .3, 0, r * 1.5); }
        else if (p === 'note') { x.font = (r * 5 + 6) + 'px sans-serif'; x.fillText(i % 2 ? '♪' : '♫', 0, 0); }
        else x.arc(0, 0, p === 'wisp' ? r * 2 : r, 0, 7);
        if (p === 'bubble') x.stroke(); else x.fill(); x.restore();
      }
      x.restore();
    };

    const put = (dx = 0, dy = 0, sx = 1, sy = 1, rot = 0, al = 1) => { x.save(); x.globalAlpha = clamp(al); x.translate(230 + dx, 110 + dy); x.rotate(rot); x.scale(sx, sy); x.drawImage(off, -230, -110, W, H); x.restore(); };

    const pieces = (u: number, kind: string) => {
      var cw = kind == 'melt' ? 10 : 23, ch = kind == 'melt' ? H : 22;
      for (var i = 0; i * cw < W; i++) for (var j = 0; j * ch < H; j++) {
        var n = i * 31 + j, a = rnd(n), b = rnd(n + 7), dx = 0, dy = 0, rot = 0, al = 1 - u;
        if (kind === 'shatter') { dx = (i * cw - 220) * u * (.3 + a); dy = -60 * b * u + 260 * u * u; rot = (a - .5) * 5 * u; }
        if (kind === 'pixel') { al = a < u ? 0 : 1; dx = (a - .5) * 20 * u; }
        if (kind === 'melt') { dy = u * u * (60 + 140 * a); }
        if (kind === 'burn') { dy = -u * 70 * b; al = clamp((i / 20 - u * 1.5) * 3 + a); }
        x.save(); x.globalAlpha = clamp(al); x.translate(i * cw + cw / 2 + dx, j * ch + ch / 2 + dy); x.rotate(rot);
        x.drawImage(off, i * cw * S, j * ch * S, cw * S, ch * S, -cw / 2, -cw / 2, cw + .6, ch + .6); x.restore();
      }
    };

    const enter = (e: string, k: number) => {
      var q = out(k), r = 1 - q;
      if (e === 'comet' || e === 'slide') put(r * 480);
      else if (e === 'drop') put(0, -200 * (1 - back(k)));
      else if (e === 'bounce') put(0, 160 * (1 - back(k)), 1 + Math.sin(k * 9) * .12 * (1 - k), 1 - Math.sin(k * 9) * .12 * (1 - k));
      else if (e === 'zoom') put(0, 0, 1 + r * 2, 1 + r * 2, 0, q);
      else if (e === 'open') { x.save(); x.beginPath(); x.rect(230 - 240 * q, 0, 480 * q, H); x.clip(); put(); x.restore(); }
      else if (e === 'portal') put(0, 0, q, Math.max(.22, clamp(k * 2 - 1)));
      else if (e === 'fade') put(0, r * 30, 1 + r * .15, 1, 0, k);
      else if (e === 'flip') put(0, 0, 1, Math.max(.22, Math.cos(r * 9) * q + .001));
      else if (e === 'spin') put(0, 0, q, q, r * 7);
      else if (e === 'slash') { [0, 1].forEach(s => { x.save(); x.beginPath(); x.rect(0, s * 110, W, 110); x.clip(); put((s ? -1 : 1) * r * 480); x.restore(); }); }
      else pieces(1 - k, 'pixel');
    };

    const leave = (e: string, u: number) => {
      if (e === 'shatter' || e === 'pixel' || e === 'melt' || e === 'burn') pieces(u, e);
      else if (e === 'lift') put(0, -u * u * 180, 1, 1, 0, 1 - u);
      else if (e === 'slide') put(-u * u * 560);
      else if (e === 'blink') put(0, 0, 1 + u * .3, Math.max(.22, 1 - u * 1.3), 0, Math.sin(u * 40) > 0 ? 1 - u : 0);
      else if (e === 'collapse') put(0, 0, 1 - u, 1 - u, u * 5);
      else if (e === 'zoomout') put(0, 0, 1 + u * 1.5, 1 + u * 1.5, 0, 1 - u);
      else { [-1, 1].forEach(s => { x.save(); x.translate(s * u * u * 260, s * u * 30); path(x, s < 0 ? [[0, 0], [270, 0], [190, H], [0, H]] : [[270, 0], [W, 0], [W, H], [190, H]]); x.clip(); x.globalAlpha = 1 - u; x.drawImage(off, 0, 0, W, H); x.restore(); }); }
    };

    const draw = (t: number) => {
      x.setTransform(S, 0, 0, S, 0, 0); x.clearRect(0, 0, W, H);
      var end = 3.6, e = th.en;
      banner(Math.min(e == 'comet' ? Math.max(t, .45) : t + .3, end));
      if (e === 'comet' && t < .45) { var hx = 520 - 440 * (t / .45) * (t / .45); x.fillStyle = lg(x, hx, 0, hx + 200, 0, [th.L, th.M, th.M + '00']); x.shadowColor = th.M; x.shadowBlur = 30; path(x, [[hx, 110], [hx + 30, 96], [hx + 220, 110], [hx + 30, 124]]); x.fill(); x.shadowBlur = 0; }
      else if (t < .55 && e !== 'comet') enter(e, t / .55);
      else if (t > end) leave(th.ex, clamp((t - end) / .9));
      else put();
      particles(t, out((t - .3) * 2) * (1 - clamp((t - end) / .9)));
      var u = t - .45; if (u > 0 && u < .3) { var q = x.createRadialGradient(103, 109, 0, 103, 109, 90); q.addColorStop(0, '#fff'); q.addColorStop(1, th.M + '00'); x.globalAlpha = .75 * (1 - u / .3); x.fillStyle = q; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
    };

    const loop = (n: number) => {
      draw(((n - t0) / 1000) % 4.8);
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(animId);
  }, [themeIndex, appName, titleText, messageText, showIcon, showAppName, showTitle, showMessage, iconSize, appNameSize, titleSize, messageSize, bgColor, bgOpacity, cornerRadius, borderStyle, cardScale, glowIntensity]);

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
