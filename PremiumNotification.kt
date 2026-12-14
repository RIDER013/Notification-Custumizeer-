/*
 PremiumNotification.kt : Dynamic Multi-Style HUD Notification Service with Hardware Acceleration, WebView Timer Resumption, Robust Title Extraction, and Reliable Listener Rebinding.
*/
package com.rider.notificationcustomizer

import android.annotation.SuppressLint
import android.app.ActivityOptions
import android.app.Notification
import android.app.PendingIntent
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.PixelFormat
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.provider.Settings
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import android.util.Base64
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.WindowManager
import android.util.Log
import android.webkit.ConsoleMessage
import android.webkit.WebChromeClient
import android.webkit.WebView
import android.webkit.WebViewClient
import com.getcapacitor.BridgeActivity
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.io.File
import kotlin.math.abs

open class NotifService : NotificationListenerService() {
    override fun onCreate() {
        super.onCreate()
        try {
            val channelId = "rider_hud_fg_channel"
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                val channel = android.app.NotificationChannel(
                    channelId,
                    "HUD Active Service",
                    android.app.NotificationManager.IMPORTANCE_LOW
                )
                val nm = getSystemService(Context.NOTIFICATION_SERVICE) as android.app.NotificationManager
                nm.createNotificationChannel(channel)
            }
            val notification = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                Notification.Builder(this, channelId)
                    .setContentTitle("Rider Notification HUD Active")
                    .setContentText("Listening for incoming notifications")
                    .setSmallIcon(android.R.drawable.ic_dialog_info)
                    .build()
            } else {
                @Suppress("DEPRECATION")
                Notification.Builder(this)
                    .setContentTitle("Rider Notification HUD Active")
                    .setContentText("Listening for incoming notifications")
                    .setSmallIcon(android.R.drawable.ic_dialog_info)
                    .build()
            }
            startForeground(1001, notification)
        } catch (e: Exception) {}
    }

    override fun onListenerConnected() {
        super.onListenerConnected()
    }

    override fun onNotificationPosted(sbn: StatusBarNotification) {
        val n = sbn.notification
        if (sbn.packageName == packageName || sbn.isOngoing) return
        if (n.flags and Notification.FLAG_GROUP_SUMMARY != 0) return
        
        val extras = n.extras
        val app = try {
            packageManager.getApplicationLabel(packageManager.getApplicationInfo(sbn.packageName, 0)).toString()
        } catch (e: Exception) { sbn.packageName }

        val title = extras.getCharSequence(Notification.EXTRA_TITLE)?.toString() 
            ?: extras.getCharSequence("android.title.big")?.toString()
            ?: extras.getCharSequence(Notification.EXTRA_TITLE_BIG)?.toString() 
            ?: extras.getCharSequence(Notification.EXTRA_CONVERSATION_TITLE)?.toString()
            ?: app

        val text = extras.getCharSequence(Notification.EXTRA_TEXT)?.toString() 
            ?: extras.getCharSequence(Notification.EXTRA_BIG_TEXT)?.toString()
            ?: extras.getCharSequence(Notification.EXTRA_SUB_TEXT)?.toString() 
            ?: ""

        // Read user's selected theme by exact name/ID (with index fallback)
        val selectedThemeName = Overlay.readSavedThemeName(applicationContext)
        val selectedThemeIdx = Overlay.readSavedThemeIndex(applicationContext)

        Overlay.show(
            applicationContext,
            app,
            title,
            text,
            icon(sbn.packageName),
            selectedThemeName,
            selectedThemeIdx
        ) { open(n.contentIntent) }
    }

    private fun icon(pkg: String): String? = try {
        val d = packageManager.getApplicationIcon(pkg)
        val bmp = Bitmap.createBitmap(96, 96, Bitmap.Config.ARGB_8888)
        d.setBounds(0, 0, 96, 96)
        d.draw(Canvas(bmp))
        val out = ByteArrayOutputStream()
        bmp.compress(Bitmap.CompressFormat.PNG, 100, out)
        "data:image/png;base64," + Base64.encodeToString(out.toByteArray(), Base64.NO_WRAP)
    } catch (e: Exception) { null }

    private fun open(intent: PendingIntent?) {
        intent ?: return
        try {
            if (Build.VERSION.SDK_INT >= 34) {
                val o = ActivityOptions.makeBasic().setPendingIntentBackgroundActivityStartMode(
                    ActivityOptions.MODE_BACKGROUND_ACTIVITY_START_ALLOWED)
                intent.send(this, 0, null, null, null, null, o.toBundle())
            } else intent.send()
        } catch (e: PendingIntent.CanceledException) { }
    }
}

// Alias for compatibility with workflow manifest if referencing CustomNotificationListenerService
class CustomNotificationListenerService : NotifService()

@CapacitorPlugin(name = "NotificationBridge")
class NotificationBridge : Plugin() {
    @PluginMethod
    fun requestPermission(call: PluginCall) {
        val type = call.getString("type")
        if (type == "overlay") {
            val intent = Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION)
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            context.startActivity(intent)
            call.resolve()
        } else if (type == "notification") {
            val intent = Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS)
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            context.startActivity(intent)
            call.resolve()
        } else {
            call.reject("Invalid permission type")
        }
    }

    @PluginMethod
    fun saveTheme(call: PluginCall) {
        val themeName = (call.getString("themeName") ?: call.getString("themeId") ?: "").trim()
        val theme = call.getInt("theme") ?: 0
        val prefs = context.applicationContext.getSharedPreferences("NotificationPrefs", Context.MODE_PRIVATE)
        prefs.edit()
            .putString("selected_theme_name", themeName)
            .putInt("selected_theme", theme)
            .commit()
        try {
            if (themeName.isNotEmpty()) {
                File(context.filesDir, "theme_name.txt").writeText(themeName)
                File(context.applicationContext.filesDir, "theme_name.txt").writeText(themeName)
                File(context.cacheDir, "theme_name.txt").writeText(themeName)
                File(context.applicationContext.cacheDir, "theme_name.txt").writeText(themeName)
            }
            File(context.filesDir, "theme.txt").writeText(theme.toString())
            File(context.applicationContext.filesDir, "theme.txt").writeText(theme.toString())
            File(context.cacheDir, "theme.txt").writeText(theme.toString())
            File(context.applicationContext.cacheDir, "theme.txt").writeText(theme.toString())
        } catch (_: Exception) {}
        call.resolve()
    }

    @PluginMethod
    fun savePosition(call: PluginCall) {
        val pos = call.getString("position") ?: "top"
        val prefs = context.applicationContext.getSharedPreferences("NotificationPrefs", Context.MODE_PRIVATE)
        prefs.edit().putString("selected_position", pos).commit()
        call.resolve()
    }

    @PluginMethod
    fun testOverlay(call: PluginCall) {
        try {
            val selectedThemeName = Overlay.readSavedThemeName(context.applicationContext)
            val selectedThemeIdx = Overlay.readSavedThemeIndex(context.applicationContext)
            Overlay.show(
                context.applicationContext,
                "Test App",
                "Test Title",
                "This is a test notification overlay!",
                null,
                selectedThemeName,
                selectedThemeIdx
            ) {}
            call.resolve()
        } catch (e: Exception) {
            call.reject("Test overlay failed: ${e.message}")
        }
    }

    @PluginMethod
    fun getInstalledApps(call: PluginCall) {
        val apps = org.json.JSONArray()
        try {
            val pm = context.packageManager
            val packages = pm.getInstalledPackages(0)
            for (p in packages) {
                if (pm.getLaunchIntentForPackage(p.packageName) != null) {
                    val name = p.applicationInfo?.loadLabel(pm)?.toString() ?: p.packageName
                    val obj = JSONObject().put("name", name).put("packageName", p.packageName)
                    apps.put(obj)
                }
            }
        } catch (e: Exception) {}
        val res = com.getcapacitor.JSObject().put("apps", apps)
        call.resolve(res)
    }
}

object Overlay {
    private val handler = Handler(Looper.getMainLooper())
    private var current: WebView? = null
    private var lastPostTime = 0L

    fun readSavedThemeName(context: Context): String {
        val candidates = listOf(
            File(context.filesDir, "theme_name.txt"),
            File(context.applicationContext.filesDir, "theme_name.txt"),
            File(context.cacheDir, "theme_name.txt"),
            File(context.applicationContext.cacheDir, "theme_name.txt")
        )
        for (f in candidates) {
            try {
                if (f.exists()) {
                    val v = f.readText().trim()
                    if (v.isNotEmpty()) return v
                }
            } catch (_: Exception) {}
        }
        return try {
            context.applicationContext
                .getSharedPreferences("NotificationPrefs", Context.MODE_PRIVATE)
                .getString("selected_theme_name", "")?.trim() ?: ""
        } catch (_: Exception) { "" }
    }

    fun readSavedThemeIndex(context: Context): Int {
        val candidates = listOf(
            File(context.filesDir, "theme.txt"),
            File(context.applicationContext.filesDir, "theme.txt"),
            File(context.cacheDir, "theme.txt"),
            File(context.applicationContext.cacheDir, "theme.txt")
        )
        for (f in candidates) {
            try {
                if (f.exists()) {
                    val v = f.readText().trim().toIntOrNull()
                    if (v != null && v >= 0) return v
                }
            } catch (_: Exception) {}
        }
        return try {
            context.applicationContext
                .getSharedPreferences("NotificationPrefs", Context.MODE_PRIVATE)
                .getInt("selected_theme", 0)
        } catch (_: Exception) { 0 }
    }

    @SuppressLint("SetJavaScriptEnabled", "ClickableViewAccessibility")
    fun show(
        context: Context,
        app: String,
        title: String,
        msg: String,
        icon: String?,
        themeName: String,
        themeIndex: Int = 0,
        onTap: () -> Unit = {}
    ) {
        val now = System.currentTimeMillis()
        // Prevent rapid duplicate spam from immediately destroying active WebView before load finishes
        if (now - lastPostTime < 300 && current != null) return
        lastPostTime = now

        handler.post {
            val wm = context.getSystemService(Context.WINDOW_SERVICE) as WindowManager
            handler.removeCallbacksAndMessages(null)
            remove(wm)

            val data = JSONObject()
                .put("app", app)
                .put("title", title)
                .put("msg", msg)
                .put("icon", icon ?: "")
                .put("themeName", themeName)
                .put("themeId", themeName)
                .put("theme", themeIndex)
                .toString()
                .replace("\u2028", "\\u2028")
                .replace("\u2029", "\\u2029")
            
            val web = WebView(context)
            web.setBackgroundColor(Color.TRANSPARENT)
            web.setLayerType(View.LAYER_TYPE_HARDWARE, null)
            web.settings.javaScriptEnabled = true
            web.settings.domStorageEnabled = true
            
            web.webChromeClient = object : WebChromeClient() {
                override fun onConsoleMessage(message: ConsoleMessage): Boolean {
                    Log.e("RIDER-Notification", "JS ${message.message()} at line ${message.lineNumber()}: ${message.sourceId()}")
                    return true
                }
            }
            web.webViewClient = object : WebViewClient() {
                override fun onPageFinished(view: WebView, url: String) {
                    view.onResume()
                    view.resumeTimers()
                    view.evaluateJavascript("show($data)", null)
                }
            }
            web.setOnTouchListener { _, e ->
                if (e.action == MotionEvent.ACTION_UP) { onTap(); remove(wm) }
                true
            }
            
            web.onResume()
            web.resumeTimers()
            web.loadDataWithBaseURL(null, PAGE, "text/html", "utf-8", null)

            val width = context.resources.displayMetrics.widthPixels
            val prefs = context.getSharedPreferences("NotificationPrefs", Context.MODE_PRIVATE)
            val pos = prefs.getString("selected_position", "top") ?: "top"
            val gravity = when (pos) {
                "center" -> Gravity.CENTER
                "bottom" -> Gravity.BOTTOM
                else -> Gravity.TOP
            }
            val flags = WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or
                        WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN or
                        WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED

            val params = WindowManager.LayoutParams(
                width, width * 220 / 460,
                WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
                flags,
                PixelFormat.TRANSLUCENT
            ).apply { this.gravity = gravity }

            try {
                wm.addView(web, params)
                current = web
                handler.postDelayed({ remove(wm) }, 5500)
            } catch (e: Exception) {
                Log.e("RIDER-Notification", "Unable to attach notification overlay", e)
                try { web.destroy() } catch (_: Exception) {}
            }
        }
    }

    private fun remove(wm: WindowManager) {
        current?.let { 
            try {
                if (it.isAttachedToWindow) wm.removeView(it)
            } catch (_: Exception) {}
            try {
                it.destroy()
            } catch (_: Exception) {}
        }
        current = null
    }
}

private const val PAGE = """<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;background:transparent}canvas{width:100vw;display:block}</style><canvas id="c"></canvas><script>var W=460,H=220,S=2,c=document.getElementById('c'),x=c.getContext('2d');c.width=W*S;c.height=H*S;
var off=document.createElement('canvas');off.width=W*S;off.height=H*S;var g=off.getContext('2d');
var clamp=v=>Math.max(0,Math.min(1,v)),out=v=>1-Math.pow(1-clamp(v),3),back=v=>{v=clamp(v)-1;return 1+v*v*(2.7*v+1.7)};
var rnd=i=>{var s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
var path=(o,p)=>{o.beginPath();p.forEach((q,i)=>i?o.lineTo(q[0],q[1]):o.moveTo(q[0],q[1]));o.closePath()};
var roundedRect=(ctx,rx,ry,rw,rh,r)=>{if(rw<=0||rh<=0)return;r=Math.max(0,Math.min(r,rw/2,rh/2));ctx.beginPath();ctx.moveTo(rx+r,ry);ctx.lineTo(rx+rw-r,ry);ctx.quadraticCurveTo(rx+rw,ry,rx+rw,ry+r);ctx.lineTo(rx+rw,ry+rh-r);ctx.quadraticCurveTo(rx+rw,ry+rh,rx+rw-r,ry+rh);ctx.lineTo(rx+r,ry+rh);ctx.quadraticCurveTo(rx,ry+rh,rx,ry+rh-r);ctx.lineTo(rx,ry+r);ctx.quadraticCurveTo(rx,ry,rx+r,ry);ctx.closePath()};
var lg=(o,a,b,d,e,s)=>{var l=o.createLinearGradient(a,b,d,e);s.forEach((q,i)=>l.addColorStop(i/(s.length-1),q));return l};
var dot=(px,py,r)=>{g.beginPath();g.arc(px,py,Math.max(0,r),0,7);g.fill()};
var fit=(s,max)=>{s=String(s||'').replace(/\s+/g,' ');if(g.measureText(s).width<=max)return s;while(s&&g.measureText(s+'…').width>max)s=s.slice(0,-1);return s+'…'};

// Exact animation list mirrored from src/App.tsx (names, order, and colors)
var ANIMATIONS = `crystal,snow,❄|Glacier,effdff,3cc8f0,06304f|Amethyst,fbeaff,c04cf0,2e0745|Emerald Ice,e2fff0,22d98a,043a26|Ruby Frost,ffe4ea,ff3d6e,3d0314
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

var EN=['comet','drop','zoom','open','portal','slash','slide','flip','spin','fade','pixel','bounce'];
var EX=['shatter','burn','blink','lift','melt','collapse','split','slide','pixel','zoomout'];
var T=[];
ANIMATIONS.replace(/\r/g,'').split('\n').forEach((line,f)=>{
  if(!line.trim())return;
  var p=line.trim().split('|'),h=p[0].split(',');
  p.slice(1).forEach((q,v)=>{
    var a=q.trim().split(',');
    T.push({
      f:f,v:v,
      id:a[0].trim(),
      name:a[0].trim(),
      L:'#'+a[1].trim(),
      M:'#'+a[2].trim(),
      D:'#'+a[3].trim(),
      o:h[0].trim(),
      p:h[1].trim(),
      s:h[2].trim(),
      en:EN[(f*5+v)%12],
      ex:EX[(f*3+v)%10],
      sh:(f+v)%6,
      ex2:[null,'orbit','smoke','sparkle'][v]
    });
  });
});

var th=T[0],info={app:'',title:'',msg:''},iconImg=null;

function spike(px,py,a,len,w,k,curve){
  if(k<=0)return;
  g.save();g.translate(px,py);g.rotate(a*Math.PI/180);g.scale(k,Math.min(k,1));
  g.fillStyle=lg(g,0,0,len,0,[th.D,th.M,th.L]);g.shadowColor=th.M;g.shadowBlur=14;
  g.beginPath();g.moveTo(-4,-w);g.quadraticCurveTo(len*.5,-w-curve,len,0);g.quadraticCurveTo(len*.5,w*.6-curve,-4,w);g.closePath();g.fill();g.restore();
}
function heartFn(px,py,r){
  g.beginPath();g.moveTo(px,py+r);g.bezierCurveTo(px-r*1.8,py-r*.2,px-r*.8,py-r*1.5,px,py-r*.5);g.bezierCurveTo(px+r*.8,py-r*1.5,px+r*1.8,py-r*.2,px,py+r);g.fill();
}

function ornament(o,t){
  var k=back((t-.5)/.5),L=th.L,M=th.M,D=th.D;g.save();g.lineCap='round';g.lineJoin='round';
  var around=(n,len,w,curve,anim)=>{
    for(var i=0;i<n;i++){
      var top=i<n/2,j=i%(n/2),px=130+j*(260/(n/2-1));
      spike(px,top?84:134,(top?-90:90)+(j-n/4)*9,len*(.6+rnd(i+th.v*31)*.7)*(anim?1+.3*Math.sin(t*11+i*2):1),w,back((t-.5-i*.02)/.4),curve);
    }
    [150,180,212].forEach(a=>spike(84,108,a,len+22,w+3,k,curve));
  };
  if(o==='crystal')around(14,36,10,0,false);
  else if(o==='flame')around(18,34,11,14,true);
  else if(o==='horn')around(10,38,12,22,false);
  else if(o==='blade'){[[-168,95,92],[168,95,92],[-12,80,390],[12,80,390],[-30,55,390],[210,60,92]].forEach(a=>spike(a[2],108,a[0],a[1],7,k,6));}
  else if(o==='wing'){[-1,1].forEach(s=>{for(var r=0;r<2;r++)for(var i=0;i<7;i++){var flap=Math.sin(t*4)*6;spike(s<0?92:392,100+i*4+r*3,s<0?228-i*12+flap:-48+i*12-flap,(82-i*8)*(1-r*.35),7,back((t-.45-i*.04-r*.1)/.4),s*-10);}});}
  else if(o==='rays'){g.save();g.translate(82,108);g.rotate(t*.5);for(var i=0;i<20;i++)spike(0,0,i*18,i%2?50:72,5,k,0);g.restore();}
  else if(o==='bolt'){g.shadowColor=M;g.shadowBlur=18;var f=Math.floor(t*14);for(var b=0;b<8;b++){if(rnd(f+b*9)<.3)continue;var sx=96+b*42,s=b%2?1:-1,sy=s<0?84:134;g.strokeStyle=b%3?L:M;g.lineWidth=1.5+rnd(b+f)*2.5;g.beginPath();g.moveTo(sx,sy);for(var i=1;i<6;i++)g.lineTo(sx+(rnd(f*7+b*11+i)-.5)*40,sy+s*i*10*k);g.stroke();}}
  else if(o==='drip'){g.fillStyle=M;g.shadowColor=M;g.shadowBlur=12;for(var i=0;i<13;i++){var px=108+i*22,l=(12+rnd(i)*30)*out((t-.6)/1.2)*(1+.15*Math.sin(t*3+i));if(l>0){roundedRect(g,px-4,126,8,l,4);g.fill();}dot(px,126+l,5.5);if(i%2)dot(px,84,7*k+Math.sin(t*4+i)*2);}}
  else if(o==='flower'||o==='vine'){g.strokeStyle=M;g.lineWidth=3;[80,138].forEach(y=>{g.beginPath();for(var i=0;i<=320*out((t-.5)/.8);i+=8)g.lineTo(80+i,y+Math.sin(i/22+(y>100?3:0))*8);g.stroke();});for(var i=0;i<14;i++){var px=92+i*24,py=(i%2?138:80)+Math.sin((px-80)/22+(i%2?3:0))*8,s=back((t-.7-i*.05)/.4)*(7+rnd(i)*6);if(s<=0)continue;g.save();g.translate(px,py);g.rotate(t*.4+i);g.fillStyle=o==='vine'?M:L;var n=o==='vine'?2:6;for(var p=0;p<n;p++){g.rotate(6.283/n);g.beginPath();g.ellipse(s,0,s,s*.45,0,0,7);g.fill();}g.fillStyle=o==='vine'?L:M;dot(0,0,s*.35);g.restore();}}
  else if(o==='orbit'){g.shadowColor=M;g.shadowBlur=14;for(var i=0;i<3;i++){var rx=Math.max(0.01,(176+i*14)*out((t-.4)/.6)),ry=34+i*10,tl=(i-1)*.07;g.strokeStyle=M;g.lineWidth=1.5;g.beginPath();g.ellipse(236,108,rx,ry,tl,0,7);g.stroke();var a=t*(2+i)+i*2,px=rx*Math.cos(a),py=ry*Math.sin(a);g.fillStyle=L;dot(236+px*Math.cos(tl)-py*Math.sin(tl),108+px*Math.sin(tl)+py*Math.cos(tl),5);}}
  else if(o==='circuit'){g.strokeStyle=M;g.fillStyle=L;g.shadowColor=M;g.shadowBlur=10;g.lineWidth=2;for(var i=0;i<14;i++){var px=106+i*21,s=i%2?1:-1,y=s<0?82:136,h=(14+rnd(i+th.v)*30)*out((t-.5-i*.03)/.5),e=px+(rnd(i+3)-.5)*30;g.beginPath();g.moveTo(px,y);g.lineTo(px,y+s*h*.5);g.lineTo(e,y+s*h);g.stroke();if(h>2)g.fillRect(e-3,y+s*h-3,6,6);}}
  else if(o==='wave'){for(var i=0;i<3;i++){g.fillStyle=[D,M,L][i]+'aa';g.beginPath();g.moveTo(66,140);for(var px=66;px<=420;px+=6)g.lineTo(px,152-i*9-k*8+Math.sin(px/26+t*(3+i)+i*2)*10);g.lineTo(420,124);g.lineTo(66,124);g.fill();}g.fillStyle=M;for(var i=0;i<8;i++){g.beginPath();g.arc(130+i*36,83,Math.max(0,(11+Math.sin(t*4+i)*6)*k),3.14,6.28);g.fill();}}
  else if(o==='smoke'){for(var i=0;i<30;i++){var px=80+rnd(i)*320,u=(t*.5+rnd(i+50))%1,py=132-u*80+rnd(i+9)*20,r=12+u*24,q=g.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,M+'99');q.addColorStop(1,M+'00');g.globalAlpha=(1-u)*out(t-.4);g.fillStyle=q;g.fillRect(px-r,py-r,2*r,2*r);}g.globalAlpha=1;}
  else if(o==='gear'){var gear=(px,py,r,d)=>{if(k<=0)return;g.save();g.translate(px,py);g.rotate(t*d);g.scale(k,k);g.fillStyle=lg(g,-r,-r,r,r,[L,M,D]);g.beginPath();for(var i=0;i<48;i++){var a=i/48*6.283,q=i%4<2?r:r*.8;g.lineTo(q*Math.cos(a),q*Math.sin(a));}g.closePath();g.arc(0,0,r*.35,0,7,true);g.fill();g.restore();};gear(82,108,56,.8);gear(396,84,30,-1.5);gear(364,142,20,2);gear(140,76,18,-2);}
  else if(o==='heart'){g.shadowColor=M;g.shadowBlur=14;for(var i=0;i<14;i++){var top=i<7,px=120+(i%7)*47,s=back((t-.5-i*.04)/.4)*(8+rnd(i)*8)*(1+.18*Math.sin(t*7+i));g.fillStyle=i%2?L:M;if(s>0)heartFn(px,(top?76:142)+Math.sin(t*3+i)*4,s);}g.fillStyle=M;if(k>0)heartFn(82,104,44*k*(1+.07*Math.sin(t*8)));}
  else if(o==='butterfly'){g.shadowColor=M;g.shadowBlur=12;[[96,68],[402,76],[370,150],[150,152],[280,62]].forEach((p,i)=>{var s=back((t-.5-i*.12)/.5);if(s<=0)return;g.save();g.translate(p[0]+Math.sin(t*2+i)*8,p[1]+Math.cos(t*3+i)*6);g.scale(s,s);g.rotate(Math.sin(t+i)*.4);var f=.35+.65*Math.abs(Math.sin(t*9+i));[-1,1].forEach(d=>{g.fillStyle=M;g.beginPath();g.ellipse(d*11*f,-5,12*f,10,d*.5,0,7);g.fill();g.fillStyle=L;g.beginPath();g.ellipse(d*8*f,7,8*f,7,-d*.5,0,7);g.fill();});g.fillStyle=D;g.fillRect(-1.5,-10,3,22);g.restore();});}
  else if(o==='equal'){g.shadowColor=M;g.shadowBlur=10;for(var i=0;i<30;i++){var px=106+i*10,h=(6+Math.abs(Math.sin(t*(6+rnd(i)*6)+i))*34)*k;if(h<=0)continue;g.fillStyle=lg(g,0,82-h,0,82,[L,M]);g.fillRect(px,82-h,6,h);g.fillStyle=lg(g,0,136,0,136+h*.7,[M,D]);g.fillRect(px,136,6,h*.7);}}
  else if(o==='laser'){g.shadowColor=M;g.shadowBlur=16;for(var i=0;i<10;i++){var a=Math.sin(t*(1+i*.17)+i)*.9+(i%2?-1.57:1.57),len=90*k;g.strokeStyle=i%3?M:L;g.lineWidth=2;g.beginPath();g.moveTo(130+i*28,108);g.lineTo(130+i*28+Math.cos(a)*len,108+Math.sin(a)*len);g.stroke();}g.strokeStyle=L;g.lineWidth=3;for(var r=0;r<2;r++){g.beginPath();g.arc(82,108,Math.max(0,(44+r*9)*k),t*(r?-3:3),t*(r?-3:3)+4);g.stroke();}}
  else if(o==='hex'){g.shadowColor=M;g.shadowBlur=10;g.lineWidth=2;for(var i=0;i<26;i++){var top=i<13,px=96+(i%13)*27,py=(top?78:140)+(i%2?0:top?-13:13),r=14*back((t-.45-(i%13)*.04)/.4),al=.35+.65*Math.abs(Math.sin(t*3-i*.6));if(r<=0)continue;g.globalAlpha=al;g.strokeStyle=M;g.beginPath();for(var j=0;j<6;j++)g.lineTo(px+r*Math.cos(j*1.047),py+r*Math.sin(j*1.047));g.closePath();g.stroke();}g.globalAlpha=1;}
  else if(o==='meteor'){for(var i=0;i<16;i++){var u=(t*(.8+rnd(i))+rnd(i+4))%1,px=440-u*400+rnd(i+7)*40,py=30+rnd(i+2)*150+u*30;g.globalAlpha=Math.sin(u*3.14)*out(t-.4);g.strokeStyle=lg(g,px,py,px+55,py-6,[L,M+'00']);g.lineWidth=2+rnd(i)*4;g.beginPath();g.moveTo(px,py);g.lineTo(px+55,py-6);g.stroke();g.fillStyle=L;dot(px,py,2+rnd(i)*3);}g.globalAlpha=1;}
  else if(o==='crown'){g.shadowColor=M;g.shadowBlur=16;if(k>0){g.save();g.translate(82,76);g.scale(k,k);g.fillStyle=lg(g,0,-30,0,8,[L,M]);path(g,[[-30,6],[-36,-26],[-15,-10],[0,-36],[15,-10],[36,-26],[30,6]]);g.fill();g.fillStyle=D;dot(0,-4,5);dot(-18,-2,3);dot(18,-2,3);g.restore();}for(var i=0;i<9;i++)spike(140+i*30,84,-90,20+(i%2)*14,6,back((t-.6-i*.04)/.4),0);[-1,1].forEach(s=>{for(var i=0;i<4;i++)spike(s<0?90:396,116,s<0?170-i*18:10+i*18,60-i*8,6,k,s*8);});}
  else if(o==='tentacle'){g.shadowColor=M;g.shadowBlur=10;for(var i=0;i<10;i++){var top=i<5,px=130+(i%5)*65,py=top?86:132,dir=top?-1:1,gr=out((t-.5-i*.05)/.7);for(var j=0;j<22;j++){if(j/22>gr)break;var sx=px+Math.sin(j*.28+t*4+i)*j*.9,sy=py+dir*j*2.3;g.fillStyle=j%5?M:L;dot(sx,sy,8-j*.33);}}}
  else if(o==='pillar'){for(var i=0;i<18;i++){var px=90+i*19+Math.sin(t*2+i)*8,h=(45+rnd(i+th.v)*45)*(1+.25*Math.sin(t*5+i))*k;if(h<=0)continue;g.fillStyle=lg(g,0,108-h,0,108+h,[M+'00',(i%3?M:L)+'cc',M+'00']);g.fillRect(px,108-h,9,h*2);}}
  else if(o==='diamond'){g.shadowColor=M;g.shadowBlur=16;[[82,62,17],[134,62,10],[192,56,13],[262,62,9],[330,54,15],[396,68,12],[432,110,14],[380,160,11],[300,160,14],[220,162,9],[142,158,13],[52,112,13]].forEach((p,i)=>{var k2=back((t-.45-i*.05)/.4),r=p[2]*k2;if(r<=0)return;g.save();g.translate(p[0],p[1]+Math.sin(t*3+i)*4);g.scale(Math.cos(t*3+i)*.45+.65,1);g.fillStyle=lg(g,-r,-r,r,r,[L,M,D]);path(g,[[-r,-r*.35],[-r*.55,-r*.9],[r*.55,-r*.9],[r,-r*.35],[0,r*1.15]]);g.fill();g.strokeStyle=L;g.lineWidth=1;g.stroke();path(g,[[-r,-r*.35],[r,-r*.35],[0,r*1.15],[-r*.4,-r*.35],[0,-r*.9],[r*.4,-r*.35],[0,r*1.15]]);g.stroke();g.restore();});}
  else if(o==='sparkle'){g.fillStyle=L;g.shadowColor=M;g.shadowBlur=10;[[104,66],[390,70],[420,128],[250,146],[180,68],[320,66],[60,140]].forEach((p,i)=>{var s=Math.max(0,Math.sin(t*5+i*1.9))*11*out(t-.6);if(s<=0)return;path(g,[[p[0]-s,p[1]],[p[0]-1.5,p[1]-1.5],[p[0],p[1]-s],[p[0]+1.5,p[1]-1.5],[p[0]+s,p[1]],[p[0]+1.5,p[1]+1.5],[p[0],p[1]+s],[p[0]-1.5,p[1]+1.5]]);g.fill();});}
  g.restore();
}

function banner(t){
  var L=th.L,M=th.M,D=th.D;
  g.setTransform(S,0,0,S,0,0);
  g.clearRect(0,0,W,H);

  g.save();
  g.translate(230,110);
  g.scale(.9,.9);
  g.translate(-230,-110);
  if(th.ex2&&th.ex2!==th.o)ornament(th.ex2,t);
  ornament(th.o,t);

  var k=back((t-.4)/.4);
  if(k>0){
    if(iconImg){
      g.save();g.translate(85,110);g.scale(k,k);g.shadowColor=M;g.shadowBlur=26;
      g.drawImage(iconImg,-18,-18,36,36);g.restore();
    }else{
      g.save();g.translate(85,110);g.scale(k,k);
      var hex=r=>Array.from({length:6},(_,i)=>[r*Math.cos(i*1.047-1.571),r*Math.sin(i*1.047-1.571)]);
      g.shadowColor=M;g.shadowBlur=26;g.fillStyle=lg(g,-30,-30,30,30,[L,M,D]);path(g,hex(36));g.fill();
      g.shadowBlur=0;g.fillStyle=D;path(g,hex(28));g.fill();
      g.fillStyle=L;g.font='32px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(th.s,0,1);g.restore();
    }
  }

  g.save();g.globalAlpha=out(t/0.4);g.shadowColor='#000000ff';g.shadowBlur=10;
  var y=88;
  if(info.app){g.font='800 11px sans-serif';g.fillStyle=M;g.fillText(fit(String(info.app).toUpperCase(),260),140,y);y+=20}
  if(info.title){g.font='italic 900 17px sans-serif';g.fillStyle=L;g.fillText(fit(info.title,270),140,y);y+=22}
  if(info.msg){g.font='600 13px sans-serif';g.fillStyle='#ffffff';g.fillText(fit(info.msg,270),140,y)}
  g.restore();g.restore();
}

function findTheme(data){
  var nm=String(data.themeName||data.themeId||'').trim();
  if(nm){
    for(var k=0;k<T.length;k++){
      if(T[k].name===nm||T[k].id===nm)return T[k];
    }
    var low=nm.toLowerCase();
    for(var k=0;k<T.length;k++){
      if(T[k].name.toLowerCase()===low)return T[k];
    }
  }
  var idx=typeof data.theme==='number'&&data.theme>=0?data.theme:0;
  return T[idx%T.length]||T[0];
}

var t0=0;
function play(data,done){
  th=findTheme(data);info=data;t0=performance.now();
  if(window._iv)clearInterval(window._iv);
  window._iv=setInterval(()=>{
    var n=performance.now();
    var t=Math.max(0,(n-t0)/1000);
    if(t>=4.6){
      clearInterval(window._iv);
      x.clearRect(0,0,W*S,H*S);
      if(done)done();
      return;
    }
    x.setTransform(S,0,0,S,0,0);
    x.clearRect(0,0,W,H);
    banner(Math.min(t+.3,3.6));
    put();
  },16);
}

function put(){
  x.save();
  x.setTransform(1,0,0,1,0,0);
  x.clearRect(0,0,c.width,c.height);
  x.drawImage(off,0,0);
  x.restore();
}
function show(d){
  var go=()=>play(d);
  if(d.icon){var im=new Image();im.onload=()=>{iconImg=im;go()};im.onerror=()=>{iconImg=null;go()};im.src=d.icon}else{iconImg=null;go()}
}
</script>"""
