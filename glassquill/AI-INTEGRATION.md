# GlassQuill AI Integration

## Quick Start

1. **Ensure Ollama is running:**
   ```bash
   ollama serve
   ```

2. **Add Ollama wrapper to glassquill.cpp:**
   
   Add after the includes (line 17):
   ```cpp
   #include <winsock2.h>
   #include <ws2tcpip.h>
   #pragma comment(lib, "ws2_32.lib")
   
   // [Paste OllamaWrapper class here from ollama-wrapper.cpp]
   OllamaWrapper gOllama;
   ```

3. **Add Ctrl+Space handler in WM_KEYDOWN:**
   ```cpp
   if (wParam == VK_SPACE && (GetKeyState(VK_CONTROL) & 0x8000)) {
       // Convert gBuffer to std::string
       std::string text;
       for (wchar_t wc : gBuffer) text += (char)wc;
       
       std::string prompt = "Complete this code:\n" + text;
       std::string result = gOllama.chat("qwen2.5-coder:7b", prompt);
       
       // Insert result at caret
       for (char c : result) {
           gBuffer.insert(gBuffer.begin() + gCaret, (wchar_t)c);
           ++gCaret;
       }
       return 0;
   }
   ```

4. **Build:**
   ```bash
   build-ai.bat
   ```

## Features

- **Ctrl+Space**: AI code completion
- Works offline with local Ollama
- No API keys needed
- ~500ms response time

## Models

- `qwen2.5-coder:7b` - Fast, 4GB
- `codellama:70b` - Smarter, 40GB

Change model in the code: `gOllama.chat("model-name", prompt)`
