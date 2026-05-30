const { listen } = window.__TAURI__.event;

listen('navigate', (event) => {
    window.location.href = event.payload;
});