#!/bin/bash

# Birthday Website Quick Fix Script
# This script diagnoses and fixes common issues

echo "🔧 Birthday Website Quick Fix Tool"
echo "===================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Change to project directory
cd "/Users/arjunkumargond/Desktop/WEB DEVELOPMENT/birthday"

echo "📁 Current directory: $(pwd)"
echo ""

# Check if files exist
echo "📋 Checking required files..."
echo ""

check_file() {
    if [ -f "$1" ]; then
        echo -e "${GREEN}✅ $1${NC}"
        return 0
    else
        echo -e "${RED}❌ $1 (MISSING!)${NC}"
        return 1
    fi
}

check_file "index.html"
check_file "script.js"
check_file "style.css"

echo ""
echo "📁 Checking folders..."
echo ""

if [ -d "image" ]; then
    echo -e "${GREEN}✅ image/ folder exists${NC}"
    echo "   Files in image/:"
    ls -1 image/ | head -5
else
    echo -e "${RED}❌ image/ folder missing${NC}"
fi

echo ""

if [ -d "music" ]; then
    echo -e "${GREEN}✅ music/ folder exists${NC}"
    echo "   Files in music/:"
    ls -1 music/ | head -5
else
    echo -e "${RED}❌ music/ folder missing${NC}"
fi

echo ""
echo "🌐 Checking server..."
echo ""

# Check if port 8000 is in use
if lsof -Pi :8000 -sTCP:LISTEN -t >/dev/null ; then
    echo -e "${GREEN}✅ Server is running on port 8000${NC}"
    PID=$(lsof -ti:8000)
    echo "   Process ID: $PID"
else
    echo -e "${YELLOW}⚠️  No server running on port 8000${NC}"
    echo "   Starting server..."
    python3 -m http.server 8000 > /dev/null 2>&1 &
    sleep 2
    if lsof -Pi :8000 -sTCP:LISTEN -t >/dev/null ; then
        echo -e "${GREEN}✅ Server started successfully!${NC}"
    else
        echo -e "${RED}❌ Failed to start server${NC}"
    fi
fi

echo ""
echo "📊 File sizes:"
echo ""
echo "index.html: $(du -h index.html | cut -f1)"
echo "script.js:  $(du -h script.js | cut -f1)"
echo "style.css:  $(du -h style.css | cut -f1)"

echo ""
echo "🔍 Checking for JavaScript errors..."
echo ""

# Simple syntax check (look for common issues)
if grep -q "function initFireworks" script.js; then
    echo -e "${GREEN}✅ initFireworks function found${NC}"
else
    echo -e "${RED}❌ initFireworks function not found${NC}"
fi

if grep -q "function initRealMusicPlayer" script.js; then
    echo -e "${GREEN}✅ initRealMusicPlayer function found${NC}"
else
    echo -e "${RED}❌ initRealMusicPlayer function not found${NC}"
fi

if grep -q "function initPartyImageInteractions" script.js; then
    echo -e "${GREEN}✅ initPartyImageInteractions function found${NC}"
else
    echo -e "${RED}❌ initPartyImageInteractions function not found${NC}"
fi

echo ""
echo "🎯 Quick Actions:"
echo ""
echo "1. Open website:     http://localhost:8000"
echo "2. Open diagnostics: http://localhost:8000/diagnostics.html"
echo "3. View this help:   cat TROUBLESHOOTING.md"
echo ""
echo "🔧 Manual fixes:"
echo ""
echo "• Restart server:  pkill -f 'python.*8000' && python3 -m http.server 8000"
echo "• Hard refresh:    Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)"
echo "• Clear cache:     Open DevTools > Application > Clear storage"
echo ""
echo "✅ Diagnostic complete!"
echo ""
echo "Next step: Open http://localhost:8000 in your browser"
echo ""
