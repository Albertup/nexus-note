use std::fs;

#[tauri::command]
fn save_note(content: String) -> Result<String, String> {
    let user_profile = std::env::var("USERPROFILE").unwrap_or_else(|_| ".".to_string());
    let save_path = format!("{}\\Desktop\\Nexus_Nota_Segura.txt", user_profile);
    
    match fs::write(&save_path, content) {
        Ok(_) => Ok(format!("¡Nota guardada y asegurada en tu Escritorio!")),
        Err(e) => Err(format!("Error interno (Rust): {}", e))
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![save_note])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
