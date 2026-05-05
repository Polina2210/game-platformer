class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
        
        this.currentLevel = 1;
        this.score = 0;
        this.health = 3;
        this.gameRunning = true;
        this.levelComplete = false;
        this.paused = false;
        this.imagesLoaded = false;
        
        this.inputHandler = new InputHandler();
        this.imageLoader = new ImageLoader();
        this.soundManager = new SoundManager(); 
        this.soundManager.loadSounds(); 
        this.player = null;
        this.platforms = [];
        this.coins = [];
        this.enemies = [];
        this.flag = null;
        
        this.cameraX = 0;
        this.cameraY = 0;
        this.currentLevelWidth = 3000;
        this.parallaxFactor = 0.3;
        
        // Флаг для звука шагов
        this.wasMoving = false;
        
        this.loadAllImages();
        this.showLoadingScreen();
    }
    
    loadAllImages() {
        const imagesToLoad = {
            'background': 'assets/images/background.png',
            
            'idle': 'assets/images/player/idle.png',
            'run1': 'assets/images/player/run1.png',
            'run2': 'assets/images/player/run2.png',
            'jump': 'assets/images/player/jump.png',
            'hurt': 'assets/images/player/hurt.png',
            
            'plunt1': 'assets/images/enemies/plunt1.png',
            'plunt2': 'assets/images/enemies/plunt2.png',
            'plunt3': 'assets/images/enemies/plunt3.png',
            
            'platform_normal': 'assets/images/platforms/grass.png',
            'platform_moving': 'assets/images/platforms/moving.png',
            'platform_breakable': 'assets/images/platforms/breakable.png',
            
            'coin': 'assets/images/items/coin.png',
            'flag': 'assets/images/items/flag.png'
        };
        
        this.imageLoader.queue(imagesToLoad);
        
        this.imageLoader.onProgress = (loaded, total) => {
            this.updateLoadingProgress(loaded, total);
        };
        
        this.imageLoader.onComplete = (images) => {
            this.allImages = images;
            this.imagesLoaded = true;
            this.initGameWithImages();
        };
    }
    
    updateLoadingProgress(loaded, total) {
        const percent = Math.floor((loaded / total) * 100);
        if (this.ctx) {
            this.ctx.fillStyle = '#1a1a2e';
            this.ctx.fillRect(0, 0, this.width, this.height);
            this.ctx.fillStyle = 'white';
            this.ctx.font = '24px monospace';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(`Загрузка... ${percent}%`, this.width/2, this.height/2);
        }
    }
    
    showLoadingScreen() {
        this.ctx.fillStyle = '#1a1a2e';
        this.ctx.fillRect(0, 0, this.width, this.height);
        this.ctx.fillStyle = 'white';
        this.ctx.font = '24px monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Загрузка игры...', this.width/2, this.height/2);
    }
    
    initGameWithImages() {
        this.levels = this.createLevels();
        this.loadLevel(this.currentLevel);
        this.updateUI();
        // НЕ ЗАПУСКАЕМ МУЗЫКУ АВТОМАТИЧЕСКИ - будет по клику
        this.gameLoop();
    }
    
    createLevels() {
        const platformTextures = {
            normal: this.allImages['platform_normal'],
            moving: this.allImages['platform_moving'],
            breakable: this.allImages['platform_breakable']
        };
        
        return {
            1: {
                platforms: [
                    new Platform(0, 580, 172, 52, 'normal', platformTextures),
                    new Platform(250, 520, 172, 52, 'normal', platformTextures),
                    new Platform(422, 520, 172, 52, 'normal', platformTextures),
                    new Platform(400, 460, 64, 32, 'moving', platformTextures),
                    new Platform(550, 400, 64, 40, 'breakable', platformTextures),
                    new Platform(680, 340, 172, 52, 'normal', platformTextures),
                    new Platform(850, 460, 172, 52, 'normal', platformTextures),
                    new Platform(1000, 380, 64, 32, 'moving', platformTextures),
                    new Platform(1150, 320, 64, 40, 'breakable', platformTextures),
                    new Platform(1350, 420, 172, 52, 'normal', platformTextures),
                    new Platform(1500, 300, 172, 52, 'normal', platformTextures),
                    new Platform(1700, 460, 64, 32, 'moving', platformTextures),
                    new Platform(1900, 360, 172, 52, 'normal', platformTextures),
                    new Platform(2100, 260, 64, 40, 'breakable', platformTextures),
                    new Platform(2300, 420, 172, 52, 'normal', platformTextures),
                    new Platform(2500, 320, 172, 52, 'normal', platformTextures),
                    new Platform(2700, 200, 172, 52, 'normal', platformTextures)
                ],
                coins: [
                    new Coin(300, 480, this.allImages['coin']),
                    new Coin(450, 420, this.allImages['coin']),
                    new Coin(600, 360, this.allImages['coin']),
                    new Coin(720, 300, this.allImages['coin']),
                    new Coin(900, 420, this.allImages['coin']),
                    new Coin(1050, 340, this.allImages['coin']),
                    new Coin(1200, 280, this.allImages['coin']),
                    new Coin(1400, 380, this.allImages['coin']),
                    new Coin(1550, 260, this.allImages['coin']),
                    new Coin(1750, 420, this.allImages['coin']),
                    new Coin(1950, 320, this.allImages['coin']),
                    new Coin(2150, 220, this.allImages['coin']),
                    new Coin(2350, 380, this.allImages['coin']),
                    new Coin(2550, 280, this.allImages['coin']),
                    new Coin(2750, 160, this.allImages['coin'])
                ],
                enemies: [
                    new Enemy(400, 475, 'plunt1', this.allImages),
                    new Enemy(900, 415, 'plunt3', this.allImages),
                    new Enemy(1450, 375, 'plunt1', this.allImages),
                    new Enemy(1900, 315, 'plunt2', this.allImages),
                    new Enemy(2300, 375, 'plunt3', this.allImages)
                ],
                flag: new Flag(2850, 150, this.allImages['flag']),
                levelWidth: 3000,
                startX: 50,
                startY: 516
            },
            2: {
                platforms: [
                    new Platform(0, 580, 172, 52, 'normal', platformTextures),
                    new Platform(200, 520, 64, 32, 'moving', platformTextures),
                    new Platform(330, 450, 64, 40, 'breakable', platformTextures),
                    new Platform(480, 500, 172, 52, 'normal', platformTextures),
                    new Platform(600, 400, 64, 32, 'moving', platformTextures),
                    new Platform(770, 440, 64, 40, 'breakable', platformTextures),
                    new Platform(900, 340, 172, 52, 'normal', platformTextures),
                    new Platform(1050, 380, 64, 32, 'moving', platformTextures),
                    new Platform(1180, 300, 172, 52, 'normal', platformTextures),
                    new Platform(1350, 370, 64, 40, 'breakable', platformTextures),
                    new Platform(1500, 310, 64, 32, 'moving', platformTextures),
                    new Platform(1650, 240, 172, 52, 'normal', platformTextures),
                    new Platform(1800, 320, 172, 52, 'normal', platformTextures),
                    new Platform(1950, 200, 64, 40, 'breakable', platformTextures),
                    new Platform(2100, 280, 64, 32, 'moving', platformTextures),
                    new Platform(2280, 170, 172, 52, 'normal', platformTextures),
                    new Platform(2450, 240, 172, 52, 'normal', platformTextures),
                    new Platform(2600, 140, 172, 52, 'normal', platformTextures)
                ],
                coins: [
                    new Coin(250, 480, this.allImages['coin']),
                    new Coin(380, 410, this.allImages['coin']),
                    new Coin(530, 460, this.allImages['coin']),
                    new Coin(660, 360, this.allImages['coin']),
                    new Coin(820, 400, this.allImages['coin']),
                    new Coin(950, 300, this.allImages['coin']),
                    new Coin(1100, 340, this.allImages['coin']),
                    new Coin(1230, 260, this.allImages['coin']),
                    new Coin(1400, 330, this.allImages['coin']),
                    new Coin(1550, 270, this.allImages['coin']),
                    new Coin(1700, 200, this.allImages['coin']),
                    new Coin(1850, 280, this.allImages['coin']),
                    new Coin(2000, 160, this.allImages['coin']),
                    new Coin(2150, 240, this.allImages['coin']),
                    new Coin(2350, 130, this.allImages['coin']),
                    new Coin(2500, 200, this.allImages['coin']),
                    new Coin(2650, 100, this.allImages['coin'])
                ],
                enemies: [
                    new Enemy(230, 480, 'plunt1', this.allImages),
                    new Enemy(400, 400, 'plunt2', this.allImages),
                    new Enemy(640, 360, 'plunt3', this.allImages),
                    new Enemy(950, 300, 'plunt1', this.allImages),
                    new Enemy(1200, 260, 'plunt2', this.allImages),
                    new Enemy(1530, 270, 'plunt3', this.allImages),
                    new Enemy(1850, 280, 'plunt1', this.allImages),
                    new Enemy(2150, 240, 'plunt2', this.allImages),
                    new Enemy(2500, 200, 'plunt3', this.allImages)
                ],
                flag: new Flag(2750, 100, this.allImages['flag']),
                levelWidth: 3000,
                startX: 50,
                startY: 516
            }
        };
    }
    
    loadLevel(levelNum) {
        const level = this.levels[levelNum];
        if (!level) {
            this.gameComplete();
            return;
        }
        
        this.platforms = [...level.platforms];
        this.coins = [...level.coins];
        this.enemies = [...level.enemies];
        this.flag = level.flag;
        this.currentLevelWidth = level.levelWidth || 3000;
        this.player = new Player(level.startX, level.startY, this.allImages, this.soundManager);
        
        // Сброс камеры и флага шагов при загрузке уровня
        this.cameraX = 0;
        this.cameraY = 0;
        this.wasMoving = false;
        
        this.gameRunning = true;
        this.levelComplete = false;
    }
    
    update() {
        if (!this.gameRunning || this.levelComplete || this.paused) return;
        
        // Сохраняем состояние движения ДО обновления игрока
        const wasMoving = this.wasMoving;
        
        this.player.update(this.inputHandler, this.platforms);
        this.enemies.forEach(enemy => enemy.update());
        this.platforms.forEach(platform => platform.update());
        if (this.flag) this.flag.update();
        
        // Проверяем, двигается ли игрок сейчас (по горизонтали и на земле)
        const isMoving = Math.abs(this.player.vx) > 0 && this.player.onGround;
        
        // Звук шагов
        if (isMoving && !wasMoving) {
            this.soundManager.startStepSound();
        } else if (!isMoving && wasMoving) {
            this.soundManager.stopStepSound();
        }
        this.wasMoving = isMoving;
        
        // Сбор монет
        this.coins.forEach(coin => {
            if (CollisionSystem.checkCoinCollection(this.player, coin)) {
                const points = coin.collect();
                this.score += points;
                this.updateUI();
                this.soundManager.playSound('coin');
            }
        });
        
        // Столкновения с врагами
        this.enemies.forEach(enemy => {
            if (CollisionSystem.checkEnemyCollision(this.player, enemy)) {
                if (this.player.takeDamage()) {
                    this.health--;
                    this.updateUI();
                    this.soundManager.playSound('hurt');
                    
                    if (this.health <= 0) {
                        this.gameOver();
                        return;
                    } else {
                        this.player.x -= 50;
                        this.player.vy = -8;
                    }
                }
            }
        });
        
        // Проверка победы через флажок
        if (this.flag && this.flag.checkCollision(this.player)) {
            this.flag.reach();
            this.completeLevel();
            return;
        }
        
        // Обновление камеры
        let targetCameraX = this.player.x + this.player.width / 2 - this.width / 2;
        targetCameraX = Math.max(0, Math.min(targetCameraX, this.currentLevelWidth - this.width));
        this.cameraX = this.cameraX * 0.9 + targetCameraX * 0.1;
        
        let targetCameraY = this.player.y - this.height / 2;
        targetCameraY = Math.max(0, Math.min(targetCameraY, 600));
        this.cameraY = this.cameraY * 0.9 + targetCameraY * 0.1;
        
        // Падение в пропасть
        if (this.player.y > this.height + 200) {
            if (this.player.takeDamage()) {
                this.health--;
                this.updateUI();
                this.soundManager.playSound('hurt');
                
                if (this.health <= 0) {
                    this.gameOver();
                } else {
                    const level = this.levels[this.currentLevel];
                    this.player.resetPosition(level.startX, level.startY);
                }
            }
        }
    }
    
    completeLevel() {
        this.levelComplete = true;
        this.paused = true;
        this.soundManager.stopStepSound();
        this.soundManager.playSound('win');
        
        if (this.currentLevel < 2) {
            this.showMessage(`Уровень ${this.currentLevel} пройден!`, 
                `Монет собрано: ${this.score}\nПереход на следующий уровень...`, 
                () => {
                    this.currentLevel++;
                    this.loadLevel(this.currentLevel);
                    this.paused = false;
                    this.levelComplete = false;
                    this.updateUI();
                });
        } else {
            this.showMessage('ПОБЕДА!', 
                `Финальный счёт: ${this.score} монет!\nОтличная игра!`, 
                () => {
                    this.currentLevel = 1;
                    this.score = 0;
                    this.health = 3;
                    this.loadLevel(1);
                    this.paused = false;
                    this.levelComplete = false;
                    this.gameRunning = true;
                    this.updateUI();
                    this.hideMessage();
                });
        }
    }
    
    gameOver() {
        this.gameRunning = false;
        this.paused = true;
        this.soundManager.stopStepSound();
        this.soundManager.playSound('gameover');
        
        this.showMessage('ИГРА ОКОНЧЕНА', 
            `Вы проиграли на уровне ${this.currentLevel}\nМонет собрано: ${this.score}`, 
            () => {
                this.score = 0;
                this.health = 3;
                this.loadLevel(this.currentLevel);
                this.gameRunning = true;
                this.paused = false;
                this.levelComplete = false;
                this.updateUI();
                this.hideMessage();
            });
    }
    
    restartGame() {
        this.currentLevel = 1;
        this.score = 0;
        this.health = 3;
        this.loadLevel(1);
        this.gameRunning = true;
        this.levelComplete = false;
        this.paused = false;
        this.updateUI();
        this.hideMessage();
    }
    
    showMessage(title, text, callback) {
        const overlay = document.getElementById('messageOverlay');
        const titleEl = document.getElementById('messageTitle');
        const textEl = document.getElementById('messageText');
        const button = document.getElementById('messageButton');
        
        titleEl.textContent = title;
        textEl.textContent = text;
        overlay.classList.remove('hidden');
        
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
        newButton.addEventListener('click', () => {
            overlay.classList.add('hidden');
            if (callback) callback();
        });
    }
    
    hideMessage() {
        document.getElementById('messageOverlay').classList.add('hidden');
    }
    
    updateUI() {
        const healthPercent = (this.health / 3) * 100;
        const healthFill = document.getElementById('healthFill');
        if (healthFill) healthFill.style.width = `${healthPercent}%`;
        
        const healthText = document.getElementById('healthText');
        if (healthText) healthText.textContent = this.health;
        
        const scoreValue = document.getElementById('scoreValue');
        if (scoreValue) scoreValue.textContent = this.score;
        
        const levelValue = document.getElementById('levelValue');
        if (levelValue) levelValue.textContent = this.currentLevel;
    }
    
    render() {
        if (this.allImages && this.allImages['background']) {
            const bgImg = this.allImages['background'];
            const bgOffsetX = this.cameraX * 0.3;
            const bgOffsetY = this.cameraY * 0.3;
            this.ctx.drawImage(bgImg, -bgOffsetX, -bgOffsetY, this.width + bgOffsetX, this.height + bgOffsetY);
        } else {
            const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
            gradient.addColorStop(0, '#1a1a2e');
            gradient.addColorStop(1, '#16213e');
            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(0, 0, this.width, this.height);
        }
        
        this.platforms.forEach(p => p.draw(this.ctx, this.cameraY, this.cameraX));
        this.coins.forEach(c => c.draw(this.ctx, this.cameraY, this.cameraX));
        this.enemies.forEach(e => e.draw(this.ctx, this.cameraY, this.cameraX));
        if (this.flag) this.flag.draw(this.ctx, this.cameraY, this.cameraX);
        this.player.draw(this.ctx, this.cameraY, this.cameraX);
    }
    
    // Метод для активации звука извне (по клику)
    enableSound() {
        if (this.soundManager) {
            this.soundManager.enableSound();
        }
    }
    
    gameLoop() {
        this.update();
        this.render();
        requestAnimationFrame(() => this.gameLoop());
    }
}