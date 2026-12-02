package com.monstore.app;

import android.content.Intent;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.core.content.FileProvider;
import com.getcapacitor.BridgeActivity;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

public class MainActivity extends BridgeActivity {

  @Override
  public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    getBridge().getWebView().addJavascriptInterface(new Installeur(), "MonStoreNatif");
  }

  private void js(String code) {
    WebView w = getBridge().getWebView();
    w.post(() -> w.evaluateJavascript(code, null));
  }

  class Installeur {
    @JavascriptInterface
    public boolean peutInstaller() {
      return Build.VERSION.SDK_INT < 26 || getPackageManager().canRequestPackageInstalls();
    }

    @JavascriptInterface
    public void ouvrirAutorisation() {
      startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())));
    }

    @JavascriptInterface
    public int versionInstallee(String pkg) {
      try {
        PackageInfo pi = getPackageManager().getPackageInfo(pkg, 0);
        return Build.VERSION.SDK_INT >= 28 ? (int) pi.getLongVersionCode() : pi.versionCode;
      } catch (Exception e) {
        return -1;
      }
    }

    @JavascriptInterface
    public void ouvrirAppli(String pkg) {
      Intent i = getPackageManager().getLaunchIntentForPackage(pkg);
      if (i != null) startActivity(i);
    }

    @JavascriptInterface
    public void installer(String url, String nom) {
      if (!peutInstaller()) {
        js("window.etatInstall && etatInstall('autorisation')");
        return;
      }
      new Thread(() -> {
        try {
          File dir = new File(getCacheDir(), "apk");
          dir.mkdirs();
          File f = new File(dir, nom);
          HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
          int total = c.getContentLength();
          try (InputStream in = c.getInputStream(); FileOutputStream out = new FileOutputStream(f)) {
            byte[] buf = new byte[65536];
            long lu = 0;
            int n, dernier = -1;
            while ((n = in.read(buf)) > 0) {
              out.write(buf, 0, n);
              lu += n;
              if (total > 0) {
                int p = (int) (lu * 100 / total);
                if (p != dernier) { dernier = p; js("window.progression && progression(" + p + ")"); }
              }
            }
          }
          Uri uri = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".fileprovider", f);
          Intent i = new Intent(Intent.ACTION_VIEW);
          i.setDataAndType(uri, "application/vnd.android.package-archive");
          i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
          startActivity(i);
          js("window.etatInstall && etatInstall('ok')");
        } catch (Exception e) {
          js("window.etatInstall && etatInstall('erreur')");
        }
      }).start();
    }
  }
}
