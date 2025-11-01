#!/bin/bash

# MLM Network APK Build Script for macOS/Linux
# This script automates the APK generation process

set -e  # Exit on error

echo "================================"
echo "MLM Network APK Builder"
echo "================================"
echo ""

# Color codes for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Check Node.js
echo -e "${BLUE}[1/7] Checking Node.js installation...${NC}"
if ! command -v node &> /dev/null; then
    echo "Node.js not found. Please install from https://nodejs.org/"
    exit 1
fi
echo -e "${GREEN}✓ Node.js installed: $(node --version)${NC}"
echo ""

# Step 2: Check Java
echo -e "${BLUE}[2/7] Checking Java installation...${NC}"
if ! command -v java &> /dev/null; then
    echo "Java not found. Please install JDK from https://www.oracle.com/java/technologies/downloads/"
    exit 1
fi
echo -e "${GREEN}✓ Java installed: $(java -version 2>&1 | head -n 1)${NC}"
echo ""

# Step 3: Check Android SDK
echo -e "${BLUE}[3/7] Checking Android SDK...${NC}"
if [ -z "$ANDROID_HOME" ]; then
    echo "ANDROID_HOME not set. Please set it:"
    echo "  export ANDROID_HOME=~/Library/Android/sdk  (macOS)"
    echo "  export ANDROID_HOME=~/Android/Sdk         (Linux)"
    exit 1
fi
echo -e "${GREEN}✓ Android SDK found at: $ANDROID_HOME${NC}"
echo ""

# Step 4: Install dependencies
echo -e "${BLUE}[4/7] Installing dependencies...${NC}"
npm install
echo -e "${GREEN}✓ Dependencies installed${NC}"
echo ""

# Step 5: Build Next.js
echo -e "${BLUE}[5/7] Building Next.js project...${NC}"
npm run build
echo -e "${GREEN}✓ Next.js build complete${NC}"
echo ""

# Step 6: Setup Capacitor
echo -e "${BLUE}[6/7] Setting up Capacitor...${NC}"
npm install -g @capacitor/cli
npm install @capacitor/core @capacitor/android

if [ ! -d "android" ]; then
    echo "Initializing Capacitor..."
    npx cap init --web-dir out --app-name "MLM Network" --app-id "com.mlmnetwork.app"
    npx cap add android
else
    echo "Capacitor already initialized"
    npx cap sync
fi
echo -e "${GREEN}✓ Capacitor setup complete${NC}"
echo ""

# Step 7: Build APK
echo -e "${BLUE}[7/7] Building APK...${NC}"
cd android
./gradlew clean
./gradlew assembleRelease
cd ..

APK_PATH="android/app/build/outputs/apk/release/app-release.apk"

if [ -f "$APK_PATH" ]; then
    APK_SIZE=$(du -h "$APK_PATH" | cut -f1)
    echo -e "${GREEN}✓ APK generated successfully!${NC}"
    echo ""
    echo "================================"
    echo -e "${GREEN}BUILD SUCCESSFUL${NC}"
    echo "================================"
    echo "APK Location: $APK_PATH"
    echo "APK Size: $APK_SIZE"
    echo ""
    echo "Next steps:"
    echo "1. To install on device via USB: adb install -r $APK_PATH"
    echo "2. To sign for production: Run 'sign-apk.sh'"
    echo "3. To upload to Google Play: Use Play Console"
else
    echo -e "${YELLOW}✗ APK generation failed${NC}"
    exit 1
fi
