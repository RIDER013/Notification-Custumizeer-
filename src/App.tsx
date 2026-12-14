/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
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
F.replace(/\r/g, '').split('\n').forEach((line, f) => {
  if (!line.trim()) return;
  const p = line.trim().split('|'), h = p[0].split(',');
  p.slice(1).forEach((q, v) => {
    const a = q.trim().split(',');
    T.push({
      f, v,
      name: a[0].trim(),
      light: '#' + a[1].trim(),
      mid: '#' + a[2].trim(),
      dark: '#' + a[3].trim(),
      L: '#' + a[1].trim(),
      M: '#' + a[2].trim(),
      D: '#' + a[3].trim(),
      o: h[0].trim(),
      p: h[1].trim(),
      s: h[2].trim(),
      symbol: h[2].trim(),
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
  const [selectedThemeIndex, setSelectedThemeIndex] = useState(() => {
    const savedName = localStorage.getItem('selected_theme_name');
    if (savedName) {
      const idx = NOTIFICATION_THEMES.findIndex(t => t.name === savedName);
      if (idx >= 0) return idx;
    }
    const saved = localStorage.getItem('selected_theme_index');
    const parsed = saved ? Number(saved) : 0;
    return parsed >= 0 && parsed < NOTIFICATION_THEMES.length ? parsed : 0;
  });
  const [notificationPosition, setNotificationPosition] = useState<'top' | 'center' | 'bottom'>(() => {
    return (localStorage.getItem('notification_position') as any) || 'top';
  });
  const currentTheme = NOTIFICATION_THEMES[selectedThemeIndex] || NOTIFICATION_THEMES[0];

  useEffect(() => {
    try {
      const bridge = (window as any).Capacitor?.Plugins?.NotificationBridge;
      if (bridge && bridge.saveTheme) {
        bridge.saveTheme({
          themeName: currentTheme.name,
          themeId: currentTheme.name,
          theme: selectedThemeIndex
        });
      }
      if (bridge && bridge.savePosition) {
        bridge.savePosition({ position: notificationPosition });
      }
    } catch (_) {}
    localStorage.setItem('selected_theme_name', currentTheme.name);
    localStorage.setItem('selected_theme_index', String(selectedThemeIndex));
    localStorage.setItem('notification_position', notificationPosition);
  }, [selectedThemeIndex, currentTheme.name, notificationPosition]);

  // Installed Apps Dropdown State
  const [isAppsDropdownOpen, setIsAppsDropdownOpen] = useState(false);
  const [installedApps, setInstalledApps] = useState<{ name: string; packageName: string }[]>([
    { name: 'WhatsApp', packageName: 'com.whatsapp' },
    { name: 'Instagram', packageName: 'com.instagram.android' },
    { name: 'Telegram', packageName: 'org.telegram.messenger' },
    { name: 'YouTube', packageName: 'com.google.android.youtube' },
    { name: 'Gmail', packageName: 'com.google.android.gm' },
    { name: 'Facebook', packageName: 'com.facebook.katana' },
    { name: 'Twitter / X', packageName: 'com.twitter.android' },
    { name: 'Spotify', packageName: 'com.spotify.music' },
    { name: 'Netflix', packageName: 'com.netflix.mediaclient' },
    { name: 'Discord', packageName: 'com.discord' },
    { name: 'Snapchat', packageName: 'com.snapchat.android' },
    { name: 'Google Pay', packageName: 'com.google.android.apps.nbu.paisa.user' },
    { name: 'PhonePe', packageName: 'com.phonepe.app' },
    { name: 'Paytm', packageName: 'net.one97.paytm' },
    { name: 'Slack', packageName: 'com.Slack' },
    { name: 'LinkedIn', packageName: 'com.linkedin.android' }
  ]);
  const [selectedAppPkg, setSelectedAppPkg] = useState('com.whatsapp');

  // Click Outside to close dropdown & fetch real apps via Capacitor bridge
  useEffect_(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest('.apps-dropdown-container')) {
        setIsAppsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    try {
      const bridge = (window as any).Capacitor?.Plugins?.NotificationBridge;
      if (bridge && bridge.getInstalledApps) {
        bridge.getInstalledApps().then((res: { apps?: { name: string; packageName: string }[] }) => {
          if (res && res.apps && res.apps.length > 0) {
            setInstalledApps(res.apps);
          }
        }).catch(() => {});
      }
    } catch (_) {}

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
    <div className="min-h-screen bg-[#000000] text-slate-100 flex flex-col selection:bg-sky-400/30 selection:text-sky-200">
      
      {/* Top Ribbon */}
      <header className="sticky top-0 z-40 flex items-center justify-between gap-4 px-6 py-3 bg-[#000000]/95 backdrop-blur-md border-b border-slate-800">
        <span className="text-base font-extrabold tracking-widest bg-gradient-to-r from-white via-sky-200 to-sky-400 bg-clip-text text-transparent whitespace-nowrap shrink-0">
          RIDER
        </span>

        <div className="flex items-center gap-2 relative">
          <div className="relative apps-dropdown-container">
            <button
              onClick={() => setIsAppsDropdownOpen(!isAppsDropdownOpen)}
              className="w-10 h-10 rounded-xl bg-[#000000] border border-slate-800 text-sky-300 flex items-center justify-center hover:border-sky-400/60 hover:text-white transition-all shadow-sm"
              title="Installed Apps"
            >
              <ChevronDown className={`w-4 h-4 transition-transform ${isAppsDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isAppsDropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-[#000000] border border-slate-800 rounded-2xl shadow-2xl shadow-sky-950/40 py-3 px-4 z-50 text-left">
                <div className="flex items-center justify-between gap-2 mb-2 pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-sky-200">
                    <Smartphone className="w-4 h-4 text-sky-400" />
                    <span>Select App ({installedApps.length})</span>
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => {
                        try {
                          const bridge = (window as any).Capacitor?.Plugins?.NotificationBridge;
                          if (bridge && bridge.requestPermission) {
                            bridge.requestPermission({ type: 'notification' });
                          } else {
                            alert('Please enable Notification Access in Android Settings.');
                          }
                        } catch (_) {
                          alert('Please enable Notification Access in Android Settings.');
                        }
                      }}
                      className="text-[9px] font-semibold text-sky-300 hover:text-white underline"
                    >
                      Notif Perm
                    </button>
                    <button
                      onClick={() => {
                        try {
                          const bridge = (window as any).Capacitor?.Plugins?.NotificationBridge;
                          if (bridge && bridge.requestPermission) {
                            bridge.requestPermission({ type: 'overlay' });
                          } else {
                            alert('Please enable "Display over other apps" permission in Android Settings.');
                          }
                        } catch (_) {
                          alert('Please enable "Display over other apps" permission in Android Settings.');
                        }
                      }}
                      className="text-[9px] font-semibold text-sky-300 hover:text-white underline"
                    >
                      Display Perm
                    </button>
                  </div>
                </div>
                <div className="max-h-52 overflow-y-auto space-y-1 pr-1 custom-scrollbar mb-3">
                  {installedApps.map(app => {
                    const isSelected = selectedAppPkg === app.packageName || appName === app.name;
                    return (
                      <button
                        key={app.packageName}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedAppPkg(app.packageName);
                          setAppName(app.name);
                        }}
                        className={`w-full text-left py-2 px-2.5 rounded-xl text-xs font-medium transition-all flex items-center justify-between ${
                          isSelected ? 'bg-sky-400/15 border border-sky-400/70 text-white' : 'text-slate-300 hover:bg-slate-900 hover:text-white border border-transparent'
                        }`}
                      >
                        <span className="truncate">{app.name}</span>
                        {isSelected && <span className="text-sky-300 font-bold text-[10px]">SELECTED</span>}
                      </button>
                    );
                  })}
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-end items-center">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAppsDropdownOpen(false)}
                      className="px-3 py-1.5 text-[11px] font-semibold rounded-lg bg-[#000000] text-slate-300 hover:text-white border border-slate-800 hover:border-slate-600 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsAppsDropdownOpen(false);
                      }}
                      className="px-4 py-1.5 text-[11px] font-bold rounded-lg bg-gradient-to-r from-sky-400 via-sky-300 to-slate-100 text-slate-950 shadow-md shadow-sky-500/20 hover:brightness-105 transition-all"
                    >
                      Done
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={triggerTopDrop}
            className="w-10 h-10 rounded-xl bg-gradient-to-r from-sky-400 via-sky-300 to-slate-100 text-slate-950 flex items-center justify-center shadow-md shadow-sky-500/25 hover:brightness-105 transition-all active:scale-95"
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
          


          {/* Active Editor Panel */}
          <div className="w-full bg-[#000000] border border-slate-800 rounded-2xl p-4 sm:p-5">
            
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
                      className="w-full px-3 py-1.5 bg-[#000000] border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-sky-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-300 mb-1">Title</label>
                    <input
                      type="text"
                      value={titleText}
                      onChange={e => setTitleText(e.target.value)}
                      className="w-full px-3 py-1.5 bg-[#000000] border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-sky-400 transition-colors"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-slate-300 mb-1">Message Body</label>
                    <textarea
                      rows={2}
                      value={messageText}
                      onChange={e => setMessageText(e.target.value)}
                      className="w-full px-3 py-1.5 bg-[#000000] border border-slate-800 rounded-lg text-xs text-white focus:outline-none focus:border-sky-400 resize-none transition-colors"
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <label className="block text-[11px] font-medium text-slate-300 mb-2">Visible Elements</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <label className="flex items-center gap-2 cursor-pointer bg-[#000000] p-2 rounded-lg border border-slate-800 hover:border-slate-700 text-xs text-slate-200 transition-colors">
                      <input type="checkbox" checked={showIcon} onChange={e => setShowIcon(e.target.checked)} className="accent-sky-400" />
                      <span>App Icon</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer bg-[#000000] p-2 rounded-lg border border-slate-800 hover:border-slate-700 text-xs text-slate-200 transition-colors">
                      <input type="checkbox" checked={showAppName} onChange={e => setShowAppName(e.target.checked)} className="accent-sky-400" />
                      <span>App Name</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer bg-[#000000] p-2 rounded-lg border border-slate-800 hover:border-slate-700 text-xs text-slate-200 transition-colors">
                      <input type="checkbox" checked={showTitle} onChange={e => setShowTitle(e.target.checked)} className="accent-sky-400" />
                      <span>Title</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer bg-[#000000] p-2 rounded-lg border border-slate-800 hover:border-slate-700 text-xs text-slate-200 transition-colors">
                      <input type="checkbox" checked={showMessage} onChange={e => setShowMessage(e.target.checked)} className="accent-sky-400" />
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
                        className={`py-1.5 text-[11px] font-semibold rounded-lg border capitalize transition-all ${
                          layoutMode === mode
                            ? 'bg-gradient-to-r from-sky-400/20 to-slate-100/15 text-white border-sky-400/70'
                            : 'bg-[#000000] text-slate-400 hover:text-white border-slate-800'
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
                <div className="space-y-2 p-3 bg-[#000000] border border-slate-800 rounded-xl">
                  <span className="text-xs font-bold text-sky-100 block mb-2">Element Sizing & Scale</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-[11px]">Card Scale</span>
                      <div className="flex items-center gap-2">
                        <input type="range" min="70" max="130" value={cardScale} onChange={e => setCardScale(Number(e.target.value))} className="w-24 accent-sky-400 cursor-pointer" />
                        <span className="text-[10px] font-mono tabular-nums text-sky-300 w-8">{cardScale}%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-[11px]">Glow Intensity</span>
                      <div className="flex items-center gap-2">
                        <input type="range" min="0" max="150" value={glowIntensity} onChange={e => setGlowIntensity(Number(e.target.value))} className="w-24 accent-sky-400 cursor-pointer" />
                        <span className="text-[10px] font-mono tabular-nums text-sky-300 w-8">{glowIntensity}%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-[11px]">Icon Size</span>
                      <input type="range" min="24" max="56" value={iconSize} onChange={e => setIconSize(Number(e.target.value))} className="w-28 accent-sky-400 cursor-pointer" />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-[11px]">App Name Size</span>
                      <input type="range" min="9" max="18" value={appNameSize} onChange={e => setAppNameSize(Number(e.target.value))} className="w-28 accent-sky-400 cursor-pointer" />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-[11px]">Title Size</span>
                      <input type="range" min="9" max="18" value={titleSize} onChange={e => setTitleSize(Number(e.target.value))} className="w-28 accent-sky-400 cursor-pointer" />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-[11px]">Message Size</span>
                      <input type="range" min="8" max="16" value={messageSize} onChange={e => setMessageSize(Number(e.target.value))} className="w-28 accent-sky-400 cursor-pointer" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2 p-3 bg-[#000000] border border-slate-800 rounded-xl">
                  <span className="text-xs font-bold text-sky-100 block mb-2">Notification Position</span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['top', 'center', 'bottom'] as const).map(pos => (
                      <button
                        key={pos}
                        onClick={() => setNotificationPosition(pos)}
                        className={`py-2 text-xs font-semibold rounded-lg border capitalize transition-all ${
                          notificationPosition === pos
                            ? 'bg-gradient-to-r from-sky-400/20 to-slate-100/15 text-white border-sky-400/70 ring-1 ring-sky-400/30'
                            : 'bg-[#000000] text-slate-400 hover:text-white border-slate-800'
                        }`}
                      >
                        {pos}
                      </button>
                    ))}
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
                            ? 'bg-sky-400/15 border-sky-400 text-white ring-1 ring-sky-300/40 font-semibold'
                            : 'bg-[#000000] border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                        }`}
                      >
                        <span className="text-[11px] truncate">{theme.name}</span>
                        <span className="text-sm shrink-0 ml-1">{theme.symbol}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 p-3 bg-[#000000] border border-slate-800 rounded-xl">
                  <span className="text-xs font-bold text-sky-100 block mb-2">3-Stage Timeline</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-[11px]">Scale</span>
                      <div className="flex items-center gap-2">
                        <input type="range" min="60" max="100" value={stage1Scale} onChange={e => setStage1Scale(Number(e.target.value))} className="w-24 accent-sky-400 cursor-pointer" />
                        <span className="text-[10px] font-mono tabular-nums text-sky-300 w-8">{stage1Scale}%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-[11px]">Intensity</span>
                      <div className="flex items-center gap-2">
                        <input type="range" min="40" max="100" value={stage2Intensity} onChange={e => setStage2Intensity(Number(e.target.value))} className="w-24 accent-sky-400 cursor-pointer" />
                        <span className="text-[10px] font-mono tabular-nums text-sky-300 w-8">{stage2Intensity}%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-300 text-[11px]">Speed</span>
                      <div className="flex items-center gap-2">
                        <input type="range" min="200" max="1000" step="50" value={stage3Speed} onChange={e => setStage3Speed(Number(e.target.value))} className="w-24 accent-sky-400 cursor-pointer" />
                        <span className="text-[10px] font-mono tabular-nums text-sky-300 w-8">{stage3Speed}ms</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* RIGHT SIDE: Compact Vertical Tab Bar */}
        <div className="w-full lg:w-48 flex lg:flex-col gap-2 p-1.5 bg-[#000000] border border-slate-800 rounded-xl shrink-0">
          <button
            onClick={() => setActiveEditorTab('content')}
            className={`flex-1 lg:flex-initial py-2.5 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center lg:justify-start gap-2 whitespace-nowrap ${
              activeEditorTab === 'content'
                ? 'bg-gradient-to-r from-sky-400 via-sky-300 to-slate-100 text-slate-950 shadow-md shadow-sky-500/20'
                : 'text-slate-400 hover:text-sky-200'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> Content
          </button>
          <button
            onClick={() => setActiveEditorTab('design')}
            className={`flex-1 lg:flex-initial py-2.5 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center lg:justify-start gap-2 whitespace-nowrap ${
              activeEditorTab === 'design'
                ? 'bg-gradient-to-r from-sky-400 via-sky-300 to-slate-100 text-slate-950 shadow-md shadow-sky-500/20'
                : 'text-slate-400 hover:text-sky-200'
            }`}
          >
            <Palette className="w-3.5 h-3.5" /> Design
          </button>
          <button
            onClick={() => setActiveEditorTab('animation')}
            className={`flex-1 lg:flex-initial py-2.5 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center lg:justify-start gap-2 whitespace-nowrap ${
              activeEditorTab === 'animation'
                ? 'bg-gradient-to-r from-sky-400 via-sky-300 to-slate-100 text-slate-950 shadow-md shadow-sky-500/20'
                : 'text-slate-400 hover:text-sky-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> Animation
          </button>
        </div>

      </main>

      {/* Bottom Action Buttons */}
      <div className="w-full max-w-5xl mx-auto px-4 pb-6 flex gap-3">
        <button
          onClick={() => {
            try {
              const saveData = {
                themeIndex: selectedThemeIndex,
                themeName: currentTheme.name,
                position: notificationPosition,
                timestamp: Date.now()
              };
              localStorage.setItem('saved_fill', JSON.stringify(saveData));
              localStorage.setItem('selected_theme_name', currentTheme.name);
              localStorage.setItem('selected_theme_index', String(selectedThemeIndex));
              const bridge = (window as any).Capacitor?.Plugins?.NotificationBridge;
              if (bridge && bridge.saveTheme) {
                bridge.saveTheme({
                  themeName: currentTheme.name,
                  themeId: currentTheme.name,
                  theme: selectedThemeIndex
                });
              }
            } catch (_) {}
            alert('Fill saved successfully');
          }}
          className="flex-1 py-2.5 bg-gradient-to-r from-sky-400 via-sky-300 to-slate-100 hover:brightness-105 text-slate-950 font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-sky-500/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 whitespace-nowrap"
        >
          Save Fill
        </button>

        <button
          onClick={() => {
            try {
              const bridge = (window as any).Capacitor?.Plugins?.NotificationBridge;
              if (bridge && bridge.requestPermission) {
                bridge.requestPermission({ type: 'overlay' });
              }
            } catch (_) {}
            alert('Set successful');
          }}
          className="px-6 py-2.5 bg-[#000000] hover:bg-sky-400/10 text-sky-200 hover:text-white border border-sky-300/40 font-semibold text-xs rounded-xl shadow-md transition-all active:scale-[0.98] flex items-center justify-center whitespace-nowrap"
        >
          Set
        </button>
      </div>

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

    const spike = (px: number, py: number, a: number, len: number, w: number, k: number, curve: number) => {
      if (k <= 0) return;
      g.save(); g.translate(px, py); g.rotate(a * Math.PI / 180); g.scale(k, Math.min(k, 1));
      g.fillStyle = lg(g, 0, 0, len, 0, [th.D, th.M, th.L]); g.shadowColor = th.M; g.shadowBlur = 14 * (glowIntensity / 100);
      g.beginPath(); g.moveTo(-4, -w); g.quadraticCurveTo(len * .5, -w - curve, len, 0); g.quadraticCurveTo(len * .5, w * .6 - curve, -4, w); g.closePath(); g.fill(); g.restore();
    };
    const heartFn = (px: number, py: number, r: number) => { g.beginPath(); g.moveTo(px, py + r); g.bezierCurveTo(px - r * 1.8, py - r * .2, px - r * .8, py - r * 1.5, px, py - r * .5); g.bezierCurveTo(px + r * .8, py - r * 1.5, px + r * 1.8, py - r * .2, px, py + r); g.fill(); };

    const ornament = (o: string, t: number) => {
      var k = back((t - .5) / .5), L = th.L, M = th.M, D = th.D; g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
      var around = (n: number, len: number, w: number, curve: number, anim: boolean) => {
        for (var i = 0; i < n; i++) {
          var top = i < n / 2, j = i % (n / 2), px = 130 + j * (260 / (n / 2 - 1));
          spike(px, top ? 84 : 134, (top ? -90 : 90) + (j - n / 4) * 9, len * (.6 + rnd(i + th.v * 31) * .7) * (anim ? 1 + .3 * Math.sin(t * 11 + i * 2) : 1), w, back((t - .5 - i * .02) / .4), curve);
        }
        [150, 180, 212].forEach(a => spike(84, 108, a, len + 22, w + 3, k, curve));
      };
      if (o === 'crystal') around(14, 36, 10, 0, false);
      else if (o === 'flame') around(18, 34, 11, 14, true);
      else if (o === 'horn') around(10, 38, 12, 22, false);
      else if (o === 'blade') { [[-168, 95, 92], [168, 95, 92], [-12, 80, 390], [12, 80, 390], [-30, 55, 390], [210, 60, 92]].forEach(a => spike(a[2], 108, a[0], a[1], 7, k, 6)); }
      else if (o === 'wing') { [-1, 1].forEach(s => { for (var r = 0; r < 2; r++) for (var i = 0; i < 7; i++) { var flap = Math.sin(t * 4) * 6; spike(s < 0 ? 92 : 392, 100 + i * 4 + r * 3, s < 0 ? 228 - i * 12 + flap : -48 + i * 12 - flap, (82 - i * 8) * (1 - r * .35), 7, back((t - .45 - i * .04 - r * .1) / .4), s * -10); } }); }
      else if (o === 'rays') { g.save(); g.translate(82, 108); g.rotate(t * .5); for (var i = 0; i < 20; i++) spike(0, 0, i * 18, i % 2 ? 50 : 72, 5, k, 0); g.restore(); }
      else if (o === 'bolt') { g.shadowColor = M; g.shadowBlur = 18 * (glowIntensity / 100); var f = Math.floor(t * 14); for (var b = 0; b < 8; b++) { if (rnd(f + b * 9) < .3) continue; var sx = 96 + b * 42, s = b % 2 ? 1 : -1, sy = s < 0 ? 84 : 134; g.strokeStyle = b % 3 ? L : M; g.lineWidth = 1.5 + rnd(b + f) * 2.5; g.beginPath(); g.moveTo(sx, sy); for (var i = 1; i < 6; i++) g.lineTo(sx + (rnd(f * 7 + b * 11 + i) - .5) * 40, sy + s * i * 10 * k); g.stroke(); } }
      else if (o === 'drip') { g.fillStyle = M; g.shadowColor = M; g.shadowBlur = 12; for (var i = 0; i < 13; i++) { var px = 108 + i * 22, l = (12 + rnd(i) * 30) * out((t - .6) / 1.2) * (1 + .15 * Math.sin(t * 3 + i)); g.beginPath(); g.roundRect(px - 4, 126, 8, l, 4); g.fill(); dot(px, 126 + l, 5.5); if (i % 2) dot(px, 84, 7 * k + Math.sin(t * 4 + i) * 2); } }
      else if (o === 'flower' || o === 'vine') { g.strokeStyle = M; g.lineWidth = 3; [80, 138].forEach(y => { g.beginPath(); for (var i = 0; i <= 320 * out((t - .5) / .8); i += 8) g.lineTo(80 + i, y + Math.sin(i / 22 + (y > 100 ? 3 : 0)) * 8); g.stroke(); }); for (var i = 0; i < 14; i++) { var px = 92 + i * 24, py = (i % 2 ? 138 : 80) + Math.sin((px - 80) / 22 + (i % 2 ? 3 : 0)) * 8, s = back((t - .7 - i * .05) / .4) * (7 + rnd(i) * 6); if (s <= 0) continue; g.save(); g.translate(px, py); g.rotate(t * .4 + i); g.fillStyle = o === 'vine' ? M : L; var n = o === 'vine' ? 2 : 6; for (var p = 0; p < n; p++) { g.rotate(6.283 / n); g.beginPath(); g.ellipse(s, 0, s, s * .45, 0, 0, 7); g.fill(); } g.fillStyle = o === 'vine' ? L : M; dot(0, 0, s * .35); g.restore(); } }
      else if (o === 'orbit') { g.shadowColor = M; g.shadowBlur = 14; for (var i = 0; i < 3; i++) { var rx = (176 + i * 14) * out((t - .4) / .6), ry = 34 + i * 10, tl = (i - 1) * .07; g.strokeStyle = M; g.lineWidth = 1.5; g.beginPath(); g.ellipse(236, 108, rx, ry, tl, 0, 7); g.stroke(); var a = t * (2 + i) + i * 2, px = rx * Math.cos(a), py = ry * Math.sin(a); g.fillStyle = L; dot(236 + px * Math.cos(tl) - py * Math.sin(tl), 108 + px * Math.sin(tl) + py * Math.cos(tl), 5); } }
      else if (o === 'circuit') { g.strokeStyle = M; g.fillStyle = L; g.shadowColor = M; g.shadowBlur = 10; g.lineWidth = 2; for (var i = 0; i < 14; i++) { var px = 106 + i * 21, s = i % 2 ? 1 : -1, y = s < 0 ? 82 : 136, h = (14 + rnd(i + th.v) * 30) * out((t - .5 - i * .03) / .5), e = px + (rnd(i + 3) - .5) * 30; g.beginPath(); g.moveTo(px, y); g.lineTo(px, y + s * h * .5); g.lineTo(e, y + s * h); g.stroke(); if (h > 2) g.fillRect(e - 3, y + s * h - 3, 6, 6); } }
      else if (o === 'wave') { for (var i = 0; i < 3; i++) { g.fillStyle = [D, M, L][i] + 'aa'; g.beginPath(); g.moveTo(66, 140); for (var px = 66; px <= 420; px += 6) g.lineTo(px, 152 - i * 9 - k * 8 + Math.sin(px / 26 + t * (3 + i) + i * 2) * 10); g.lineTo(420, 124); g.lineTo(66, 124); g.fill(); } g.fillStyle = M; for (var i = 0; i < 8; i++) { g.beginPath(); g.arc(130 + i * 36, 83, Math.max(0, (11 + Math.sin(t * 4 + i) * 6) * k), 3.14, 6.28); g.fill(); } }
      else if (o === 'smoke') { for (var i = 0; i < 30; i++) { var px = 80 + rnd(i) * 320, u = (t * .5 + rnd(i + 50)) % 1, py = 132 - u * 80 + rnd(i + 9) * 20, r = 12 + u * 24, q = g.createRadialGradient(px, py, 0, px, py, r); q.addColorStop(0, M + '99'); q.addColorStop(1, M + '00'); g.globalAlpha = (1 - u) * out(t - .4); g.fillStyle = q; g.fillRect(px - r, py - r, 2 * r, 2 * r); } g.globalAlpha = 1; }
      else if (o === 'gear') { var gear = (px: number, py: number, r: number, d: number) => { g.save(); g.translate(px, py); g.rotate(t * d); g.scale(k, k); g.fillStyle = lg(g, -r, -r, r, r, [L, M, D]); g.beginPath(); for (var i = 0; i < 48; i++) { var a = i / 48 * 6.283, q = i % 4 < 2 ? r : r * .8; g.lineTo(q * Math.cos(a), q * Math.sin(a)); } g.closePath(); g.arc(0, 0, r * .35, 0, 7, true); g.fill(); g.restore(); }; gear(82, 108, 56, .8); gear(396, 84, 30, -1.5); gear(364, 142, 20, 2); gear(140, 76, 18, -2); }
      else if (o === 'heart') { g.shadowColor = M; g.shadowBlur = 14; for (var i = 0; i < 14; i++) { var top = i < 7, px = 120 + (i % 7) * 47, s = back((t - .5 - i * .04) / .4) * (8 + rnd(i) * 8) * (1 + .18 * Math.sin(t * 7 + i)); g.fillStyle = i % 2 ? L : M; if (s > 0) heartFn(px, (top ? 76 : 142) + Math.sin(t * 3 + i) * 4, s); } g.fillStyle = M; if (k > 0) heartFn(82, 104, 44 * k * (1 + .07 * Math.sin(t * 8))); }
      else if (o === 'butterfly') { g.shadowColor = M; g.shadowBlur = 12; [[96, 68], [402, 76], [370, 150], [150, 152], [280, 62]].forEach((p, i) => { var s = back((t - .5 - i * .12) / .5); if (s <= 0) return; g.save(); g.translate(p[0] + Math.sin(t * 2 + i) * 8, p[1] + Math.cos(t * 3 + i) * 6); g.scale(s, s); g.rotate(Math.sin(t + i) * .4); var f = .35 + .65 * Math.abs(Math.sin(t * 9 + i)); [-1, 1].forEach(d => { g.fillStyle = M; g.beginPath(); g.ellipse(d * 11 * f, -5, 12 * f, 10, d * .5, 0, 7); g.fill(); g.fillStyle = L; g.beginPath(); g.ellipse(d * 8 * f, 7, 8 * f, 7, -d * .5, 0, 7); g.fill(); }); g.fillStyle = D; g.fillRect(-1.5, -10, 3, 22); g.restore(); }); }
      else if (o === 'equal') { g.shadowColor = M; g.shadowBlur = 10; for (var i = 0; i < 30; i++) { var px = 106 + i * 10, h = (6 + Math.abs(Math.sin(t * (6 + rnd(i) * 6) + i)) * 34) * k; if (h <= 0) continue; g.fillStyle = lg(g, 0, 82 - h, 0, 82, [L, M]); g.fillRect(px, 82 - h, 6, h); g.fillStyle = lg(g, 0, 136, 0, 136 + h * .7, [M, D]); g.fillRect(px, 136, 6, h * .7); } }
      else if (o === 'laser') { g.shadowColor = M; g.shadowBlur = 16; for (var i = 0; i < 10; i++) { var a = Math.sin(t * (1 + i * .17) + i) * .9 + (i % 2 ? -1.57 : 1.57), len = 90 * k; g.strokeStyle = i % 3 ? M : L; g.lineWidth = 2; g.beginPath(); g.moveTo(130 + i * 28, 108); g.lineTo(130 + i * 28 + Math.cos(a) * len, 108 + Math.sin(a) * len); g.stroke(); } g.strokeStyle = L; g.lineWidth = 3; for (var r = 0; r < 2; r++) { g.beginPath(); g.arc(82, 108, Math.max(0, (44 + r * 9) * k), t * (r ? -3 : 3), t * (r ? -3 : 3) + 4); g.stroke(); } }
      else if (o === 'hex') { g.shadowColor = M; g.shadowBlur = 10; g.lineWidth = 2; for (var i = 0; i < 26; i++) { var top = i < 13, px = 96 + (i % 13) * 27, py = (top ? 78 : 140) + (i % 2 ? 0 : top ? -13 : 13), r = 14 * back((t - .45 - (i % 13) * .04) / .4), al = .35 + .65 * Math.abs(Math.sin(t * 3 - i * .6)); if (r <= 0) continue; g.globalAlpha = al; g.strokeStyle = M; g.beginPath(); for (var j = 0; j < 6; j++) g.lineTo(px + r * Math.cos(j * 1.047), py + r * Math.sin(j * 1.047)); g.closePath(); g.stroke(); } g.globalAlpha = 1; }
      else if (o === 'meteor') { for (var i = 0; i < 16; i++) { var u = (t * (.8 + rnd(i)) + rnd(i + 4)) % 1, px = 440 - u * 400 + rnd(i + 7) * 40, py = 30 + rnd(i + 2) * 150 + u * 30; g.globalAlpha = Math.sin(u * 3.14) * out(t - .4); g.strokeStyle = lg(g, px, py, px + 55, py - 6, [L, M + '00']); g.lineWidth = 2 + rnd(i) * 4; g.beginPath(); g.moveTo(px, py); g.lineTo(px + 55, py - 6); g.stroke(); g.fillStyle = L; dot(px, py, 2 + rnd(i) * 3); } g.globalAlpha = 1; }
      else if (o === 'crown') { g.shadowColor = M; g.shadowBlur = 16; g.save(); g.translate(82, 76); g.scale(k, k); g.fillStyle = lg(g, 0, -30, 0, 8, [L, M]); path(g, [[-30, 6], [-36, -26], [-15, -10], [0, -36], [15, -10], [36, -26], [30, 6]]); g.fill(); g.fillStyle = D; dot(0, -4, 5); dot(-18, -2, 3); dot(18, -2, 3); g.restore(); for (var i = 0; i < 9; i++) spike(140 + i * 30, 84, -90, 20 + (i % 2) * 14, 6, back((t - .6 - i * .04) / .4), 0); [-1, 1].forEach(s => { for (var i = 0; i < 4; i++) spike(s < 0 ? 90 : 396, 116, s < 0 ? 170 - i * 18 : 10 + i * 18, 60 - i * 8, 6, k, s * 8); }); }
      else if (o === 'tentacle') { g.shadowColor = M; g.shadowBlur = 10; for (var i = 0; i < 10; i++) { var top = i < 5, px = 130 + (i % 5) * 65, py = top ? 86 : 132, dir = top ? -1 : 1, gr = out((t - .5 - i * .05) / .7); for (var j = 0; j < 22; j++) { if (j / 22 > gr) break; var sx = px + Math.sin(j * .28 + t * 4 + i) * j * .9, sy = py + dir * j * 2.3; g.fillStyle = j % 5 ? M : L; dot(sx, sy, 8 - j * .33); } } }
      else if (o === 'pillar') { for (var i = 0; i < 18; i++) { var px = 90 + i * 19 + Math.sin(t * 2 + i) * 8, h = (45 + rnd(i + th.v) * 45) * (1 + .25 * Math.sin(t * 5 + i)) * k; if (h <= 0) continue; g.fillStyle = lg(g, 0, 108 - h, 0, 108 + h, [M + '00', (i % 3 ? M : L) + 'cc', M + '00']); g.fillRect(px, 108 - h, 9, h * 2); } }
      else if (o === 'diamond') { g.shadowColor = M; g.shadowBlur = 16; [[82, 62, 17], [134, 62, 10], [192, 56, 13], [262, 62, 9], [330, 54, 15], [396, 68, 12], [432, 110, 14], [380, 160, 11], [300, 160, 14], [220, 162, 9], [142, 158, 13], [52, 112, 13]].forEach((p, i) => { var k2 = back((t - .45 - i * .05) / .4), r = p[2] * k2; if (r <= 0) return; g.save(); g.translate(p[0], p[1] + Math.sin(t * 3 + i) * 4); g.scale(Math.cos(t * 3 + i) * .45 + .65, 1); g.fillStyle = lg(g, -r, -r, r, r, [L, M, D]); path(g, [[-r, -r * .35], [-r * .55, -r * .9], [r * .55, -r * .9], [r, -r * .35], [0, r * 1.15]]); g.fill(); g.strokeStyle = L; g.lineWidth = 1; g.stroke(); path(g, [[-r, -r * .35], [r, -r * .35], [0, r * 1.15], [-r * .4, -r * .35], [0, -r * .9], [r * .4, -r * .35], [0, r * 1.15]]); g.stroke(); g.restore(); }); }
      else if (o === 'sparkle') { g.fillStyle = L; g.shadowColor = M; g.shadowBlur = 10; [[104, 66], [390, 70], [420, 128], [250, 146], [180, 68], [320, 66], [60, 140]].forEach((p, i) => { var s = Math.max(0, Math.sin(t * 5 + i * 1.9)) * 11 * out(t - .6); if (s <= 0) return; path(g, [[p[0] - s, p[1]], [p[0] - 1.5, p[1] - 1.5], [p[0], p[1] - s], [p[0] + 1.5, p[1] - 1.5], [p[0] + s, p[1]], [p[0] + 1.5, p[1] + 1.5], [p[0], p[1] + s], [p[0] - 1.5, p[1] + 1.5]]); g.fill(); }); }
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
