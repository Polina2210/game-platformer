class Flag {
    constructor(x, y, sprite = null) {
        this.x = x;
        this.y = y;
        this.width = 48;
        this.height = 48;
        this.sprite = sprite;
        this.reached = false;
        this.animationFrame = 0;
        this.bobOffset = 0;
    }
    
    update() {
        if (!this.reached) {
            this.animationFrame++;
            this.bobOffset = Math.sin(this.animationFrame * 0.1) * 3;
        }
    }
    
    draw(ctx, cameraY, cameraX = 0) {
        if (this.reached) return;
        
        const drawX = this.x - cameraX;
        const drawY = this.y - cameraY + this.bobOffset;
        
        if (drawY + this.height < 0 || drawY > ctx.canvas.height) return;
        if (drawX + this.width < 0 || drawX > ctx.canvas.width) return;
        
        if (this.sprite && this.sprite.complete) {
            ctx.drawImage(this.sprite, drawX, drawY, this.width, this.height);
        } else {
            // Рисуем флажок если нет картинки
            ctx.fillStyle = '#e74c3c';
            ctx.fillRect(drawX + 20, drawY, 8, this.height);
            ctx.fillStyle = '#f1c40f';
            ctx.beginPath();
            ctx.moveTo(drawX + 28, drawY + 5);
            ctx.lineTo(drawX + 48, drawY + 20);
            ctx.lineTo(drawX + 28, drawY + 35);
            ctx.fill();
        }
    }
    
    checkCollision(player) {
        if (this.reached) return false;
        
        return player.x < this.x + this.width &&
               player.x + player.width > this.x &&
               player.y < this.y + this.height &&
               player.y + player.height > this.y;
    }
    
    reach() {
        this.reached = true;
    }
}