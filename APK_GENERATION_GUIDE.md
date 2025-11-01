# MLM Network PWA - APK Generation Guide

## Overview
This guide will help you generate an Android APK file from the MLM Network PWA that can be installed directly on Android devices without using the Google Play Store.

## Prerequisites

You'll need to install the following on your computer:

### 1. Node.js & npm
- Download from: https://nodejs.org/ (LTS version recommended)
- Verify installation: `node --version` and `npm --version`

### 2. Android Development Tools
Choose one of the following options:

**Option A: Using Android Studio (Recommended - Complete Package)**
- Download: https://developer.android.com/studio
- Installation takes ~10-15 minutes
- Includes Android SDK, emulator, and all necessary tools

**Option B: Using Command Line Tools Only (Lightweight)**
- Download: https://developer.android.com/tools/downloads
- Requires manual SDK setup
- Takes ~5-10 minutes

### 3. Java Development Kit (JDK)
- Download: https://www.oracle.com/java/technologies/downloads/
- Required for APK signing
- Version 11 or higher recommended

---

## Step-by-Step APK Generation

### Step 1: Download/Clone Your Project

\`\`\`bash
# If you have the code locally, navigate to the project folder
cd path/to/mlm-network-pwa

# If you need to clone from GitHub
git clone <your-github-repo-url>
cd mlm-network-pwa
\`\`\`

### Step 2: Install Dependencies

\`\`\`bash
npm install
\`\`\`

### Step 3: Build Next.js Project

\`\`\`bash
npm run build
\`\`\`

This creates an optimized production build of your web app.

### Step 4: Install Capacitor CLI Globally

\`\`\`bash
npm install -g @capacitor/cli
\`\`\`

### Step 5: Initialize Capacitor in Your Project

\`\`\`bash
npm install @capacitor/core @capacitor/android
npx cap init
\`\`\`

You'll be prompted with questions:
- **App name:** MLM Network
- **App ID:** com.mlmnetwork.app (Can be customized)
- **Package name:** com.mlmnetwork.app
- **Version:** 1.0.0
- **Angular/Vue/React/etc:** react

### Step 6: Add Android Platform

\`\`\`bash
npx cap add android
\`\`\`

This creates an `android` folder with the native Android project.

### Step 7: Configure Android Build

\`\`\`bash
cd android
./gradlew clean
./gradlew build
\`\`\`

Wait for the build to complete (3-5 minutes on first run).

### Step 8: Generate Release APK

\`\`\`bash
./gradlew assembleRelease
\`\`\`

The APK will be generated at:
\`\`\`
android/app/build/outputs/apk/release/app-release.apk
\`\`\`

---

## Option 2: Automated Script (Recommended for First-Time Users)

We've provided an automated setup script. Run this instead of manual steps:

### For Windows (PowerShell):

\`\`\`bash
npm run build-apk-windows
\`\`\`

### For macOS/Linux:

\`\`\`bash
bash build-apk.sh
\`\`\`

The script will:
1. Install all dependencies
2. Build the Next.js project
3. Initialize and setup Capacitor
4. Generate the release APK automatically

---

## Step 9: Sign the APK (For Google Play / Production)

### Generate a Keystore File (Do this once):

\`\`\`bash
keytool -genkey -v -keystore mlm-network-release.keystore -keyalg RSA -keysize 2048 -validity 10000 -alias mlm-network

# You'll be asked for:
# - Keystore password (create and remember this)
# - First/Last name
# - Organization name
# - City/State
# - Country code
\`\`\`

### Sign the APK:

\`\`\`bash
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore mlm-network-release.keystore android/app/build/outputs/apk/release/app-release-unsigned.apk mlm-network
\`\`\`

### Align the APK:

\`\`\`bash
zipalign -v 4 android/app/build/outputs/apk/release/app-release-unsigned.apk MLM-Network-v1.0.apk
\`\`\`

---

## Step 10: Install & Test on Device

### Via USB Connection:

\`\`\`bash
# Enable Developer Mode on Android device:
# Settings → About Phone → Build Number (tap 7 times)
# Settings → Developer Options → USB Debugging (enable)

# Install APK on connected device:
adb install MLM-Network-v1.0.apk

# Or for updates (replace existing):
adb install -r MLM-Network-v1.0.apk
\`\`\`

### Via Direct Download:

1. Upload `MLM-Network-v1.0.apk` to a file hosting service (Google Drive, Dropbox, etc.)
2. Share the download link with clients
3. Client downloads on Android device
4. Open file manager → tap the APK file
5. Grant permissions → Install

---

## APK File Locations

After building, you'll find:

| Type | Location | Purpose |
|------|----------|---------|
| **Debug APK** | `android/app/build/outputs/apk/debug/app-debug.apk` | Testing & development |
| **Release APK** | `android/app/build/outputs/apk/release/app-release.apk` | Production, smaller size |
| **Signed APK** | `MLM-Network-v1.0.apk` | Google Play Store ready |

---

## Testing Checklist

Before sharing with clients, verify:

- [ ] App installs without errors
- [ ] All pages load correctly
- [ ] Navigation works smoothly
- [ ] Dashboard displays data properly
- [ ] Wallet/Payment pages function
- [ ] Network tree loads without lag
- [ ] Offline mode works (PWA service worker)
- [ ] App can be uninstalled normally

---

## Troubleshooting

### Error: "Gradle build failed"
\`\`\`bash
# Solution 1: Update Gradle
cd android
./gradlew wrapper --gradle-version=8.0

# Solution 2: Clear cache
./gradlew clean
./gradlew build
\`\`\`

### Error: "Android SDK not found"
\`\`\`bash
# Set ANDROID_HOME environment variable
# Windows: setx ANDROID_HOME "C:\Users\YourUsername\AppData\Local\Android\Sdk"
# macOS: export ANDROID_HOME=~/Library/Android/sdk
# Linux: export ANDROID_HOME=~/Android/Sdk
\`\`\`

### Error: "jarsigner not found"
\`\`\`bash
# Add Java to PATH or use full path:
"C:\Program Files\Java\jdk-11\bin\jarsigner.exe" [rest of command]
\`\`\`

### APK is too large
- Current size: ~20-30MB
- Optimize: Remove unused packages, compress images
- Use ProGuard: Uncomment in `android/app/build.gradle`

---

## Distribution Options

### 1. Direct APK Distribution
- Simplest method
- Upload to Google Drive, Dropbox, or your server
- Client downloads and installs

### 2. Google Play Store
- More professional appearance
- Automatic updates
- Requires signed APK + developer account ($25 one-time)

### 3. Microsoft App Center
- Alternative to Google Play
- Free distribution option
- Good for enterprise apps

### 4. Beta Testing with Google Play Beta
- Test with limited users first
- Get feedback before public release
- Managed through Play Console

---

## Updating the APK

When you make changes to the app:

\`\`\`bash
# 1. Update code in your project
# 2. Rebuild the app
npm run build

# 3. Sync changes to Android
npx cap sync

# 4. Rebuild APK with new version
cd android
./gradlew clean
./gradlew assembleRelease

# 5. Re-sign and align
jarsigner -verbose -sigalg SHA1withRSA -digestalg SHA1 -keystore mlm-network-release.keystore android/app/build/outputs/apk/release/app-release-unsigned.apk mlm-network

zipalign -v 4 android/app/build/outputs/apk/release/app-release-unsigned.apk MLM-Network-v1.1.apk
\`\`\`

---

## Quick Reference Commands

\`\`\`bash
# Build web app
npm run build

# Initialize Capacitor
npx cap init

# Add Android platform
npx cap add android

# Sync code changes
npx cap sync

# Generate APK
cd android && ./gradlew assembleRelease

# Install on device
adb install MLM-Network-v1.0.apk

# View running apps
adb shell pm list packages

# View app logs
adb logcat
\`\`\`

---

## Video Guides

For visual learners, check these resources:
- **Capacitor Setup:** https://capacitorjs.com/docs/getting-started
- **Android Studio Installation:** https://developer.android.com/studio/install
- **APK Generation:** https://capacitorjs.com/docs/android

---

## Support & Resources

- **Capacitor Documentation:** https://capacitorjs.com/
- **Android Developer Guide:** https://developer.android.com/
- **Gradle Documentation:** https://gradle.org/
- **Community Help:** Stack Overflow, GitHub Discussions

---

## Important Notes

1. **Keystore Security:** Keep your `mlm-network-release.keystore` file safe and backed up. You'll need it for all future APK updates.

2. **Version Numbers:** Always increment the version in `android/app/build.gradle` before building new releases.

3. **Testing:** Always test the APK on actual Android devices (phones/tablets) from different manufacturers to ensure compatibility.

4. **Size Optimization:** Monitor APK size. If it exceeds 100MB, consider implementing dynamic feature delivery.

5. **Performance:** Test on older Android devices (Android 7+) to ensure compatibility and smooth performance.

---

## APK Specifications

- **Minimum Android Version:** Android 7.0 (API 24)
- **Target Android Version:** Android 14+ (API 34+)
- **Architecture:** ARM64-v8a (64-bit)
- **Expected Size:** 20-30 MB (depending on optimization)
- **Installation Time:** 1-2 minutes

---

*Last Updated: November 2025*
