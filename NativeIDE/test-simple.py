import requests

try:
    r = requests.post('http://localhost:11434/api/generate', 
        json={"model": "codellama:7b", "prompt": "Hello", "stream": False}, timeout=5)
    print("Ollama OK")
    print(r.status_code)
except:
    print("Ollama not responding")