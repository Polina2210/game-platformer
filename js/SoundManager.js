// SoundManager.js - управление звуками (с исправленными шагами)
class SoundManager {
    constructor() {
        this.sounds = {};
        this.backgroundMusic = null;
        this.muted = false;
        this.stepInterval = null;
        this.isPlayingStep = false;
        this.soundEnabled = false;
        this.lastStepTime = 0;
    }
    
    // Загрузка всех звуков
    loadSounds() {
        const soundFiles = {
            'jump': 'assets/sounds/jump.mp3',
            'coin': 'assets/sounds/coin.mp3',
            'hurt': 'assets/sounds/hurt.mp3',
            'win': 'assets/sounds/win.mp3',
            'gameover': 'assets/sounds/gameover.mp3',
            'step': 'assets/sounds/step.mp3'
        };
        
        for (let [key, path] of Object.entries(soundFiles)) {
            const audio = new Audio();
            audio.src = path;
            audio.preload = 'auto';
            audio.load();
            this.sounds[key] = audio;
            console.log('Загружен звук:', key);
        }
        
        // Фоновая музыка
        this.backgroundMusic = new Audio();
        this.backgroundMusic.src = 'assets/sounds/background.mp3';
        this.backgroundMusic.loop = true;
        this.backgroundMusic.volume = 0.3;
        console.log('Загружена фоновая музыка');
    }
    
    // Активация звука (вызывается при первом клике)
    enableSound() {
        if (this.soundEnabled) return;
        
        this.soundEnabled = true;
        
        // Запускаем фоновую музыку
        this.startBackgroundMusic();
        
        // Тестовый звук для проверки
        this.playSound('coin');
        
        console.log('🔊 Звук и музыка активированы!');
    }
    
    // Воспроизведение звука
    playSound(soundName) {
        if (this.muted || !this.soundEnabled) return;
        
        const sound = this.sounds[soundName];
        if (sound) {
            // Для шагов используем специальную логику
            if (soundName === 'step') {
                const now = Date.now();
                if (now - this.lastStepTime < 300) return; // Не чаще чем раз в 300мс
                this.lastStepTime = now;
            }
            
            // Сбрасываем звук на начало и воспроизводим
            sound.currentTime = 0;
            sound.play().catch(e => {
                console.log('Ошибка воспроизведения:', soundName, e);
            });
        }
    }
    
    // Запуск фоновой музыки
    startBackgroundMusic() {
        if (this.muted || !this.soundEnabled) return;
        if (this.backgroundMusic) {
            this.backgroundMusic.play().catch(e => {
                console.log('Музыка не загружена, требуется повторный клик');
                setTimeout(() => {
                    if (this.soundEnabled && !this.muted) {
                        this.backgroundMusic.play().catch(() => {});
                    }
                }, 100);
            });
        }
    }
    
    // Остановка фоновой музыки
    stopBackgroundMusic() {
        if (this.backgroundMusic) {
            this.backgroundMusic.pause();
            this.backgroundMusic.currentTime = 0;
        }
    }
    
    // Управление шагами (при движении)
    startStepSound() {
        if (this.muted || !this.soundEnabled) return;
        if (this.isPlayingStep) return;
        
        console.log('Шаги включены');
        this.isPlayingStep = true;
        
        // Воспроизводим шаги с интервалом
        this.stepInterval = setInterval(() => {
            if (!this.muted && this.soundEnabled && this.isPlayingStep) {
                this.playSound('step');
            }
        }, 350);
    }
    
    stopStepSound() {
        if (this.stepInterval) {
            clearInterval(this.stepInterval);
            this.stepInterval = null;
        }
        this.isPlayingStep = false;
        console.log('Шаги выключены');
    }
    
    // Включение/выключение звука
    toggleMute() {
        this.muted = !this.muted;
        
        if (this.muted) {
            this.stopBackgroundMusic();
            this.stopStepSound();
        } else if (this.soundEnabled) {
            this.startBackgroundMusic();
        }
        
        return this.muted;
    }
    
    setMusicVolume(volume) {
        if (this.backgroundMusic) {
            this.backgroundMusic.volume = Math.max(0, Math.min(1, volume));
        }
    }
}