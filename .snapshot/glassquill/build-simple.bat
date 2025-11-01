@echo off
echo Building GlassQuill Simple with AI...

where cl >nul 2>nul
if errorlevel 1 (
  echo cl.exe not found. Open x64 Native Tools Command Prompt for VS
  exit /b 1
)

cl /nologo /W3 /EHsc /O2 /std:c++17 ^
  glassquill-simple.cpp /Fe:GlassQuill-Simple.exe ^
  user32.lib gdi32.lib comctl32.lib wininet.lib

if errorlevel 1 (
  echo Build failed.
  exit /b 1
)

echo.
echo Built: GlassQuill-Simple.exe
echo.
echo Press Ctrl+Space for AI agent!
