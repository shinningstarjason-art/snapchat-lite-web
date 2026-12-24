plugins { id("com.android.application") }
android {
    namespace = "com.shinningstarjason.snaplite"
    compileSdk = 34
    defaultConfig {
        applicationId = "com.shinningstarjason.snaplite"
        minSdk = 26
        targetSdk = 34
        versionCode = 1
        versionName = "1.0"
    }
    buildTypes { release { isMinifyEnabled = false } }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
    packaging { resources { excludes += "/META-INF/{AL2.0,LGPL2.1}" } }
}
