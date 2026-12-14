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

        // Read user's selected theme from direct file or SharedPreferences
        val themeIdx = try {
            val file = File(filesDir, "theme.txt")
            if (file.exists()) file.readText().trim().toInt() else -1
        } catch (e: Exception) { -1 }

        val themeVal = if (themeIdx >= 0) {
            themeIdx
        } else {
            val prefs = getSharedPreferences("NotificationPrefs", Context.MODE_PRIVATE)
            prefs.getInt("selected_theme", 0)
        }
        val selectedTheme = themeVal + 1
        
        Overlay.show(applicationContext, app, title, text, icon(sbn.packageName), selectedTheme) { open(n.contentIntent) }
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
        val theme = call.getInt("theme") ?: 0
        val prefs = context.getSharedPreferences("NotificationPrefs", Context.MODE_PRIVATE)
        prefs.edit().putInt("selected_theme", theme).apply()
        try {
            val file = File(context.filesDir, "theme.txt")
            file.writeText(theme.toString())
        } catch (_: Exception) {}
        call.resolve()
    }

    @PluginMethod
    fun savePosition(call: PluginCall) {
        val pos = call.getString("position") ?: "top"
        val prefs = context.getSharedPreferences("NotificationPrefs", Context.MODE_PRIVATE)
        prefs.edit().putString("selected_position", pos).apply()
        call.resolve()
    }

    @PluginMethod
    fun testOverlay(call: PluginCall) {
        try {
            val themeIdx = try {
                val file = File(context.filesDir, "theme.txt")
                if (file.exists()) file.readText().trim().toInt() else -1
            } catch (e: Exception) { -1 }

            val themeVal = if (themeIdx >= 0) {
                themeIdx
            } else {
                val prefs = context.getSharedPreferences("NotificationPrefs", Context.MODE_PRIVATE)
                prefs.getInt("selected_theme", 0)
            }
            val selectedTheme = themeVal + 1
            Overlay.show(context, "Test App", "Test Title", "This is a test notification overlay!", null, selectedTheme) {}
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

    @SuppressLint("SetJavaScriptEnabled", "ClickableViewAccessibility")
    fun show(context: Context, app: String, title: String, msg: String, icon: String?, theme: Int, onTap: () -> Unit = {}) {
        val now = System.currentTimeMillis()
        // Prevent rapid duplicate spam from immediately destroying active WebView before load finishes
        if (now - lastPostTime < 300 && current != null) return
        lastPostTime = now

        handler.post {
            val wm = context.getSystemService(Context.WINDOW_SERVICE) as WindowManager
            handler.removeCallbacksAndMessages(null)
            remove(wm)

            val data = JSONObject().put("app", app).put("title", title).put("msg", msg)
                .put("icon", icon ?: "").put("theme", theme).toString()
            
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
var roundedRect=(ctx,x,y,w,h,r)=>{ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.closePath()};
var lg=(o,a,b,d,e,s)=>{var l=o.createLinearGradient(a,b,d,e);s.forEach((q,i)=>l.addColorStop(i/(s.length-1),q));return l};
var fit=(s,max)=>{s=String(s||'').replace(/\s+/g,' ');if(g.measureText(s).width<=max)return s;while(s&&g.measureText(s+'…').width>max)s=s.slice(0,-1);return s+'…'};

var F=`crystal,snow,❄|Glacier,effdff,3cc8f0,06304f|Amethyst,fbeaff,c04cf0,2e0745|Emerald Ice,e2fff0,22d98a,043a26|Ruby Frost,ffe4ea,ff3d6e,3d0314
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
tentacle,bubble,◉|Kraken,e0fff8,12bfa8,03221f|Alien,f0ffd0,a4f01a,141f02|Demon,ffdada,ef1f3d,1f0207|Eldritch,f0e0ff,9b3df0,110322|pillar,dust,✧|Aurora,e8fff4,34e8a0,06203a|Holy Light,fffff0,ffe27a,3a2f0a|Spirit Aura,e8f1ff,6f9bff,0a1440|Dark Aura,ffe0f4,e0218a,1c0216
diamond,shard,♦|Diamond,ffffff,9fe3ff,14283c|Pink Diamond,fff5fb,ff85c8,3a0c26|Black Diamond,f4f6ff,6a7390,06070d|Gold Diamond,fffbe6,ffd24a,33230a`;
var T=[];F.split('\n').forEach((line,f)=>{var p=line.split('|'),h=p[0].split(',');p.slice(1).forEach((q,v)=>{var a=q.split(',');T.push({f:f,v:v,n:a[0],L:'#'+a[1],M:'#'+a[2],D:'#'+a[3],o:h[0],p:h[1],s:h[2]})})});
var EN=['comet','drop','zoom','open','portal','slash','slide','flip','spin','fade','pixel','bounce'];
var EX=['shatter','burn','blink','lift','melt','collapse','split','slide','pixel','zoomout'];
T.forEach((t,i)=>{t.en=EN[(i*5+t.f)%12];t.ex=EX[(i*3+t.f)%10];t.sh=(t.f+t.v)%6;t.ex2=[null,'orbit','smoke','sparkle'][t.v]});

var th=T[0],info={app:'',title:'',msg:''},iconImg=null;

function ornament(o,t){
  var k=back((t-.5)/.5),L=th.L,M=th.M,D=th.D;g.save();g.lineCap='round';g.lineJoin='round';
  const rot3D=(px,py,pz,angle)=>{const rad=angle,cos=Math.cos(rad),sin=Math.sin(rad),x1=px*cos-pz*sin,z1=px*sin+pz*cos;return{x:x1+230,y:py+110,z:z1}};
  g.save();g.strokeStyle=M+'aa';g.lineWidth=1.5;g.shadowColor=M;g.shadowBlur=18;
  var angle=t*2.5,size=35*k;
  var pts=[[-size,-size,-size],[size,-size,-size],[size,size,-size],[-size,size,-size],[-size,-size,size],[size,-size,size],[size,size,size],[size,size,size]].map(p=>rot3D(p[0],p[1],p[2],angle));
  var edges=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  edges.forEach(e=>{var p1=pts[e[0]],p2=pts[e[1]];g.beginPath();g.moveTo(p1.x,p1.y);g.lineTo(p2.x,p2.y);g.stroke()});
  g.restore();
  g.save();g.translate(230,110);g.rotate(t*1.5);g.strokeStyle=L;g.lineWidth=2;g.shadowColor=L;g.shadowBlur=20;g.beginPath();g.ellipse(0,0,Math.max(0.01,90*k),Math.max(0.01,35*k),t,0,6.28);g.stroke();g.restore();
  g.restore();
}

function banner(t){
  var L=th.L,M=th.M,D=th.D;
  g.setTransform(S,0,0,S,0,0);
  g.clearRect(0,0,W,H);

  g.save();
  g.fillStyle = 'rgba(12, 10, 20, 0.96)';
  g.strokeStyle = M;
  g.lineWidth = 2;
  g.shadowColor = M;
  g.shadowBlur = 18;
  roundedRect(g, 10, 10, W - 20, H - 20, 18);
  g.fill();
  g.stroke();
  g.restore();

  g.save();
  g.translate(230,110);
  g.scale(.9,.9);
  g.translate(-230,-110);
  if(th.ex2&&th.ex2!=th.o)ornament(th.ex2,t);ornament(th.o,t);

  var k=back((t-.4)/.4);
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

  g.save();g.globalAlpha=out(t/0.4);g.shadowColor='#000000ff';g.shadowBlur=10;
  let y=88;
  if(info.app){g.font='800 11px sans-serif';g.fillStyle=M;g.fillText(fit(String(info.app).toUpperCase(),260),140,y);y+=20}
  if(info.title){g.font='italic 900 17px sans-serif';g.fillStyle=L;g.fillText(fit(info.title,270),140,y);y+=22}
  if(info.msg){g.font='600 13px sans-serif';g.fillStyle='#ffffff';g.fillText(fit(info.msg,270),140,y)}
  g.restore();g.restore();
}

var t0=0;
function play(i,data,loop,done){
  var themeIdx = data.theme > 0 ? data.theme - 1 : 0;
  th = T[themeIdx % T.length]; info = data; t0 = performance.now();
  if(window._iv) clearInterval(window._iv);
  window._iv = setInterval(()=>{
    var n = performance.now();
    var t = Math.max(0,(n-t0)/1000);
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
  }, 16);
}

function put(){
  x.drawImage(off,0,0,W,H);
}
function show(d){var go=()=>{var themeIdx = d.theme > 0 ? d.theme - 1 : 0;var i = themeIdx;play(i,d,false)};
 if(d.icon){var im=new Image();im.onload=()=>{iconImg=im;go()};im.onerror=()=>{iconImg=null;go()};im.src=d.icon}else{iconImg=null;go()}}
</script>"""
