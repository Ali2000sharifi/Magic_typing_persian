class SoundManager {
    constructor() {
        this.audioContext = null;
        this.sounds = {};
        this.backgroundMusic = null;
        this.isMuted = false;
        this.volume = 0.5;
        
        this.initAudioContext();
        this.createSounds();
    }
    
    initAudioContext() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (error) {
            console.warn('Web Audio API not supported:', error);
        }
    }
    
    // Create synthesized sounds using Web Audio API
    createSounds() {
        if (!this.audioContext) return;
        
        // Create different sound types
        this.sounds = {
            success: this.createSuccessSound(),
            error: this.createErrorSound(),
            background: this.createBackgroundMusic()
        };
    }
    
    createSuccessSound() {
        return () => {
            if (!this.audioContext || this.isMuted) return;
            
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            // Success sound: ascending notes
            oscillator.frequency.setValueAtTime(523.25, this.audioContext.currentTime); // C5
            oscillator.frequency.setValueAtTime(659.25, this.audioContext.currentTime + 0.1); // E5
            oscillator.frequency.setValueAtTime(783.99, this.audioContext.currentTime + 0.2); // G5
            
            oscillator.type = 'sine';
            gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(this.volume * 0.3, this.audioContext.currentTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.3);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.3);
        };
    }
    
    createErrorSound() {
        return () => {
            if (!this.audioContext || this.isMuted) return;
            
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            // Error sound: descending harsh notes
            oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime);
            oscillator.frequency.setValueAtTime(300, this.audioContext.currentTime + 0.1);
            oscillator.frequency.setValueAtTime(200, this.audioContext.currentTime + 0.2);
            
            oscillator.type = 'sawtooth';
            gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
            gainNode.gain.linearRampToValueAtTime(this.volume * 0.4, this.audioContext.currentTime + 0.01);
            gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.3);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + 0.3);
        };
    }
    
    createBackgroundMusic() {
        return () => {
            if (!this.audioContext || this.isMuted) return;
            
            // Create a simple background melody
            const notes = [
                { freq: 261.63, time: 0.0 },   // C4
                { freq: 293.66, time: 0.5 },   // D4
                { freq: 329.63, time: 1.0 },   // E4
                { freq: 349.23, time: 1.5 },   // F4
                { freq: 392.00, time: 2.0 },   // G4
                { freq: 349.23, time: 2.5 },   // F4
                { freq: 329.63, time: 3.0 },   // E4
                { freq: 293.66, time: 3.5 },   // D4
            ];
            
            notes.forEach(note => {
                const oscillator = this.audioContext.createOscillator();
                const gainNode = this.audioContext.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(this.audioContext.destination);
                
                oscillator.frequency.setValueAtTime(note.freq, this.audioContext.currentTime + note.time);
                oscillator.type = 'triangle';
                
                gainNode.gain.setValueAtTime(0, this.audioContext.currentTime + note.time);
                gainNode.gain.linearRampToValueAtTime(this.volume * 0.1, this.audioContext.currentTime + note.time + 0.01);
                gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + note.time + 0.4);
                
                oscillator.start(this.audioContext.currentTime + note.time);
                oscillator.stop(this.audioContext.currentTime + note.time + 0.4);
            });
        };
    }
    
    playSound(soundName) {
        if (this.sounds[soundName] && !this.isMuted) {
            try {
                // Resume audio context if suspended (required by some browsers)
                if (this.audioContext.state === 'suspended') {
                    this.audioContext.resume();
                }
                this.sounds[soundName]();
            } catch (error) {
                console.warn('Error playing sound:', error);
            }
        }
    }
    
    playBackgroundMusic() {
        if (!this.isMuted) {
            this.playSound('background');
            // Loop background music every 4 seconds
            this.backgroundMusic = setInterval(() => {
                if (!this.isMuted) {
                    this.playSound('background');
                }
            }, 4000);
        }
    }
    
    stopBackgroundMusic() {
        if (this.backgroundMusic) {
            clearInterval(this.backgroundMusic);
            this.backgroundMusic = null;
        }
    }
    
    playSuccess() {
        this.playSound('success');
    }
    
    playError() {
        this.playSound('error');
    }
    
    setVolume(volume) {
        this.volume = Math.max(0, Math.min(1, volume));
    }
    
    mute() {
        this.isMuted = true;
        this.stopBackgroundMusic();
    }
    
    unmute() {
        this.isMuted = false;
    }
    
    toggleMute() {
        if (this.isMuted) {
            this.unmute();
        } else {
            this.mute();
        }
    }
}