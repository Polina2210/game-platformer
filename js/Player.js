class Player {
    constructor(x, y, images = null, soundManager = null) {
        this.x = x;
        this.y = y;
        this.width = 64;
        this.height = 64;
        this.vx = 0;
        this.vy = 0;
        this.speed = 5;
        this.jumpPower = -15;
        this.gravity = 0.7;
        this.onGround = false;
        this.invincibleFrames = 0;
        
        this.images = images;
        this.soundManager = soundManager;  // Добавлен SoundManager
        this.currentAnim = 'idle';
        this.animFrame = 0;
        this.facingRight = true;
        
        this.animations = {
            idle: { frames: ['idle'], speed: 0.1 },
            run: { frames: ['run1', 'run2'], speed: 0.15 },
            jump: { frames: ['jump'], speed: 0.1 },
            hurt: { frames: ['hurt'], speed: 0.1 }
        };
    }
    
    update(inputHandler, platforms) {
        // Движение
        if (inputHandler.isPressed('left')) {
            this.vx = -this.speed;
            this.facingRight = false;
            this.currentAnim = 'run';
        } else if (inputHandler.isPressed('right')) {
            this.vx = this.speed;
            this.facingRight = true;
            this.currentAnim = 'run';
        } else {
            this.vx = 0;
            if (this.onGround) {
                this.currentAnim = 'idle';
            }
        }
        
        // Прыжок с звуком
        if (inputHandler.isPressed('up') && this.onGround) {
            this.vy = this.jumpPower;
            this.onGround = false;
            this.currentAnim = 'jump';
            
            // Звук прыжка
            if (this.soundManager) {
                this.soundManager.playSound('jump');
            }
        }
        
        // Анимация в воздухе
        if (!this.onGround && this.currentAnim !== 'jump') {
            this.currentAnim = 'jump';
        }
        
        // Анимация получения урона
        if (this.invincibleFrames > 0) {
            this.currentAnim = 'hurt';
        }
        
        // Физика
        this.vy += this.gravity;
        this.x += this.vx;
        this.y += this.vy;
        
        // Коллизии с платформами
        this.onGround = false;
        for (let platform of platforms) {
            CollisionSystem.handlePlayerPlatformCollision(this, platform);
        }
        
        // Границы карты
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > 3000) this.x = 3000 - this.width;
        
        // Анимация
        this.animFrame += this.animations[this.currentAnim].speed;
        if (this.animFrame >= this.animations[this.currentAnim].frames.length) {
            this.animFrame = 0;
        }
        
        // Обновление неуязвимости
        if (this.invincibleFrames > 0) {
            this.invincibleFrames--;
        }
    }
    
    takeDamage() {
        if (this.invincibleFrames === 0) {
            this.invincibleFrames = 60;
            return true;
        }
        return false;
    }
    
    resetPosition(x, y) {
        this.x = x;
        this.y = y;
        this.vx = 0;
        this.vy = 0;
        this.onGround = false;
        this.currentAnim = 'idle';
    }
    
    draw(ctx, cameraY, cameraX = 0) {
        const drawX = this.x - cameraX;
        const drawY = this.y - cameraY;
        
        // Проверка видимости
        if (drawY + this.height < 0 || drawY > ctx.canvas.height) return;
        if (drawX + this.width < 0 || drawX > ctx.canvas.width) return;
        
        // Эффект мерцания при неуязвимости
        const isInvincible = this.invincibleFrames > 0 && Math.floor(Date.now() / 50) % 2 === 0;
        
        if (isInvincible) {
            ctx.globalAlpha = 0.5;
        }
        
        // Отрисовка текущего кадра анимации
        const animConfig = this.animations[this.currentAnim];
        const frameName = animConfig.frames[Math.floor(this.animFrame)];
        const img = this.images ? this.images[frameName] : null;
        
        if (img && img.complete) {
            ctx.save();
            if (!this.facingRight) {
                ctx.translate(drawX + this.width, drawY);
                ctx.scale(-1, 1);
                ctx.drawImage(img, 0, 0, this.width, this.height);
            } else {
                ctx.drawImage(img, drawX, drawY, this.width, this.height);
            }
            ctx.restore();
        } else {
            // Заглушка, если изображение не загрузилось
            ctx.fillStyle = '#3498db';
            ctx.fillRect(drawX, drawY, this.width, this.height);
            // Глаза
            ctx.fillStyle = 'white';
            ctx.fillRect(drawX + 15, drawY + 15, 10, 10);
            ctx.fillRect(drawX + 39, drawY + 15, 10, 10);
            ctx.fillStyle = '#2c3e50';
            ctx.fillRect(drawX + 18, drawY + 18, 5, 5);
            ctx.fillRect(drawX + 42, drawY + 18, 5, 5);
        }
        
        ctx.globalAlpha = 1;
    }
}