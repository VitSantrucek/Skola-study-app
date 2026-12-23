package io.github.vitsantrucek.pocket;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.HapticFeedbackConstants;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.Collections;

/** Shows the bundled web app. A real https origin is needed for ES modules and for stored progress. */
public final class MainActivity extends Activity {
    // Reserved by Google for in-app content, never resolves on the internet. Changing it would lose saved progress.
    private static final String HOST = "appassets.androidplatform.net";

    private FrameLayout root;
    private WebView web;

    @SuppressLint({"SetJavaScriptEnabled", "JavascriptInterface"})
    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setAllowFileAccess(false);
        web.getSettings().setAllowContentAccess(false);
        web.setBackgroundColor(getColor(R.color.dark));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setWebViewClient(new LocalFiles());
        web.addJavascriptInterface(this, "PocketAndroid");

        root = new FrameLayout(this);
        root.addView(web);
        setContentView(root);
        if (Build.VERSION.SDK_INT >= 29) getWindow().setNavigationBarContrastEnforced(false);
        // Android 15+ draws under the system bars and the keyboard; older versions keep the content clear of them.
        if (Build.VERSION.SDK_INT >= 35) root.setOnApplyWindowInsetsListener((view, insets) -> {
            Insets i = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout()
                    | WindowInsets.Type.ime());
            view.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsets.CONSUMED;
        });
        setBars(false);
        web.loadUrl("https://" + HOST + "/");
    }

    /** Called by app.js whenever the theme changes. */
    @JavascriptInterface
    public void setLight(boolean light) {
        runOnUiThread(() -> setBars(light));
    }

    /** Called by app.js after an answer is checked: a short tap for right, a double one for wrong. */
    @JavascriptInterface
    public void answered(boolean correct) {
        runOnUiThread(() -> web.performHapticFeedback(Build.VERSION.SDK_INT < 30 ? HapticFeedbackConstants.VIRTUAL_KEY
                : correct ? HapticFeedbackConstants.CONFIRM : HapticFeedbackConstants.REJECT));
    }

    @SuppressWarnings("deprecation") // The replacements need Android 11; these work on every supported version.
    private void setBars(boolean light) {
        int color = getColor(light ? R.color.light : R.color.dark);
        root.setBackgroundColor(color);
        getWindow().setStatusBarColor(color);
        getWindow().setNavigationBarColor(color);
        root.setSystemUiVisibility(light
                ? View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR : 0);
    }

    /** Back closes the search, then goes to the previous page, and leaves the app from the home screen. */
    @SuppressLint("GestureBackNavigation") // Opted out of predictive back in the manifest.
    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(d => { d?.close(); return !!d; })(document.querySelector('dialog[open]'))", closed -> {
            if ("true".equals(closed)) return;
            String page = Uri.parse(String.valueOf(web.getUrl())).getFragment();
            if (page != null && page.length() > 1 && web.canGoBack()) web.goBack();
            else moveTaskToBack(true);
        });
    }

    @Override
    protected void onDestroy() {
        root.removeView(web);
        web.destroy();
        super.onDestroy();
    }

    /** Serves every request from the APK. Nothing goes to the network. */
    private final class LocalFiles extends WebViewClient {
        /** The system may kill the page's process to free memory. Start again instead of crashing; progress is saved. */
        @Override
        public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
            recreate();
            return true;
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            String path = "/".equals(url.getPath()) ? "/index.html" : url.getPath();
            if (HOST.equals(url.getHost()) && path != null) {
                try {
                    return new WebResourceResponse(type(path), null, getAssets().open("www" + path));
                } catch (IOException missing) {
                    // Falls through to 404.
                }
            }
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found",
                    Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
        }
    }

    private static String type(String path) {
        switch (path.substring(path.lastIndexOf('.') + 1)) {
            case "html": return "text/html";
            case "js": return "text/javascript";
            case "css": return "text/css";
            case "svg": return "image/svg+xml";
            case "png": return "image/png";
            case "webp": return "image/webp";
            case "woff2": return "font/woff2";
            default: return "application/octet-stream";
        }
    }
}
