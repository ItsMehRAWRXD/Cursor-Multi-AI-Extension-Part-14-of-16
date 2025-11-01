@echo off
echo π Building Native IDE Pro...

for /f "tokens=*" %%i in ('"%ProgramFiles(x86)%\Microsoft Visual Studio\Installer\vswhere.exe" -latest -property installationPath') do set VS=%%i
call "%VS%\VC\Auxiliary\Build\vcvars64.bat" >nul

mkdir build 2>nul & cd build
cmake .. -G "Visual Studio 17 2022" -A x64
cmake --build . --config Release

if exist Release\NativeIDE.exe (
    copy Release\NativeIDE.exe ..\NativeIDE-Pro.exe
    echo ✅ SUCCESS: NativeIDE-Pro.exe ready!
    echo Features: Agentic Mode, Orchestra, Copilot, Git
) else (
    echo ❌ Build failed
)
cd .. & pause