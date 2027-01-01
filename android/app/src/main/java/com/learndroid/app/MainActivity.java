package com.learndroid.app;

import android.os.Bundle;
import android.util.Log;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private static final String TAG = "LearnDroidBack";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (getBridge() == null || getBridge().getWebView() == null) {
                    Log.d(TAG, "Bridge/WebView null -> minimize");
                    moveTaskToBack(true);
                    return;
                }

                getBridge().getWebView().evaluateJavascript(
                    "(function(){ try { return window.__LEARN_DROID_BACK__ ? window.__LEARN_DROID_BACK__() : 'missing'; } catch (e) { return 'err:' + e.message; } })()",
                    value -> {
                        Log.d(TAG, "JS back handler returned: " + value);
                        if (value == null || "\"exit\"".equals(value) || "\"missing\"".equals(value) || "null".equals(value)) {
                            runOnUiThread(() -> moveTaskToBack(true));
                        }
                    }
                );
            }
        });
    }
}
