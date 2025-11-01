use tauri::{command, State};
use serde::{Deserialize, Serialize};
use std::sync::Mutex;

#[derive(Debug, Serialize, Deserialize)]
struct AIRequest {
    service: String,
    prompt: String,
}

#[derive(Debug, Serialize, Deserialize)]
struct AIResponse {
    response: String,
}

struct AppState {
    client: Mutex<reqwest::Client>,
}

#[command]
async fn query_ai(
    request: AIRequest,
    state: State<'_, AppState>
) -> Result<String, String> {
    let client = state.client.lock().unwrap().clone();
    
    let response = client
        .post("http://localhost:3003/api/query")
        .json(&request)
        .send()
        .await
        .map_err(|e| format!("Request failed: {}", e))?;
    
    let ai_response: AIResponse = response
        .json()
        .await
        .map_err(|e| format!("Parse failed: {}", e))?;
    
    Ok(ai_response.response)
}

#[command]
async fn read_file(path: String) -> Result<String, String> {
    tokio::fs::read_to_string(&path)
        .await
        .map_err(|e| format!("Failed to read {}: {}", path, e))
}

#[command]
async fn write_file(path: String, content: String) -> Result<(), String> {
    tokio::fs::write(&path, content)
        .await
        .map_err(|e| format!("Failed to write {}: {}", path, e))
}

#[command]
async fn list_files(dir: String) -> Result<Vec<String>, String> {
    let mut entries = tokio::fs::read_dir(&dir)
        .await
        .map_err(|e| format!("Failed to read directory {}: {}", dir, e))?;
    
    let mut files = Vec::new();
    while let Some(entry) = entries.next_entry().await.map_err(|e| e.to_string())? {
        if let Some(name) = entry.file_name().to_str() {
            files.push(name.to_string());
        }
    }
    
    Ok(files)
}

fn main() {
    tauri::Builder::default()
        .manage(AppState {
            client: Mutex::new(reqwest::Client::new()),
        })
        .invoke_handler(tauri::generate_handler![
            query_ai,
            read_file,
            write_file,
            list_files
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}