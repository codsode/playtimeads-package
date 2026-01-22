package expo.modules.playtimeads

import android.app.Activity
import android.content.Context
import androidx.core.os.bundleOf
import com.playtimeads.PlaytimeAds
import com.playtimeads.listeners.OfferWallInitListener
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import expo.modules.kotlin.exception.CodedException

class ExpoPlaytimeAdsModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("ExpoPlaytimeAds")

    Events("onInitSuccess", "onInitFailed", "onAlreadyInitializing")

    Function("init") { applicationKey: String, userId: String ->
      // Use Activity context if available, fallback to application context
      val activity = appContext.currentActivity
      val context: Context = activity ?: requireNotNull(appContext.reactContext)
      val packageName = context.packageName

      android.util.Log.d("PlaytimeAds", "=== PlaytimeAds Init Called ===")
      android.util.Log.d("PlaytimeAds", "App Key: $applicationKey")
      android.util.Log.d("PlaytimeAds", "User ID: $userId")
      android.util.Log.d("PlaytimeAds", "Package Name: $packageName")
      android.util.Log.d("PlaytimeAds", "Using Activity context: ${activity != null}")
      android.util.Log.d("PlaytimeAds", "================================")

      PlaytimeAds.getInstance().init(
        context,
        applicationKey,
        userId,
        object : OfferWallInitListener {
          override fun onInitSuccess() {
            android.util.Log.d("PlaytimeAds", "✅ Init SUCCESS")
            sendEvent("onInitSuccess", bundleOf())
          }

          override fun onAlreadyInitializing() {
            android.util.Log.d("PlaytimeAds", "⚠️ Already Initializing")
            sendEvent("onAlreadyInitializing", bundleOf())
          }

          override fun onInitFailed(error: String?) {
            android.util.Log.e("PlaytimeAds", "❌ Init FAILED: $error")
            sendEvent("onInitFailed", bundleOf("error" to error))
          }
        }
      )
    }

    Function("destroy") {
      PlaytimeAds.getInstance().destroy()
    }

    AsyncFunction("launchOfferwall") {
      val activity = appContext.currentActivity

      if (activity == null || activity.isFinishing || activity.isDestroyed) {
        android.util.Log.e("PlaytimeAds", "No valid Activity available to launch offerwall")
        throw CodedException("ERR_NO_ACTIVITY", "No valid Activity available. Make sure the app is in foreground.", null)
      }

      android.util.Log.d("PlaytimeAds", "Launching offerwall with Activity: ${activity.javaClass.simpleName}")

      // Run on UI thread to ensure proper Activity context
      activity.runOnUiThread {
        try {
          PlaytimeAds.getInstance().open(activity)
        } catch (e: Exception) {
          android.util.Log.e("PlaytimeAds", "Failed to launch offerwall: ${e.message}", e)
        }
      }
    }
  }
}