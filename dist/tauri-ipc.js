const { invoke } = window.__TAURI__.tauri;

function getAppVersion() {
  return invoke('get_app_version');
}

function closeApp() {
  return invoke('close_app');
}

function minimizeApp() {
  return invoke('minimize_app');
}

function maximizeApp() {
  return invoke('maximize_app');
}

function unmaximizeApp() {
  return invoke('unmaximize_app');
}

function isMaximized() {
  return invoke('is_maximized');
}

function openExternal(url) {
  return invoke('open_external', { url });
}