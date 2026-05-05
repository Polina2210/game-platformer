class Enemy {
    constructor(x, y, spriteKey, sprites = null) {
        this.x = x;
        this.y = y;
        this.width = 44;
        this.height = 44;
        this.spriteKey = spriteKey;
        this.sprites = sprites;
        this.speed = 0.7;
        this.direction = 1;
        this.moveRange = 80;
        this.originalX = x;
        this.animationFrame = 0;
        this.bobOffset = 0;
    }
    
    update() {
        this.x += this.speed * this.direction;
        if (Math.abs(this.x - this.originalX) > this.moveRange) {
            this.direction *= -1;
        }
        this.animationFrame++;
        this.bobOffset = Math.sin(this.animationFrame * 0.1) * 3;
    }
    
    draw(ctx, cameraY, cameraX = 0) {
        const drawX = this.x - cameraX;
        const drawY = this.y - cameraY;
        
        if (drawY + this.height < 0 || drawY > ctx.canvas.height) return;
        if (drawX + this.width < 0 || drawX > ctx.canvas.width) return;
        
        const sprite = this.sprites ? this.sprites[this.spriteKey] : null;
        
        if (sprite && sprite.complete) {
            ctx.drawImage(sprite, drawX, drawY + this.bobOffset, this.width, this.height);
        } else {
            ctx.fillStyle = '#e74c3c';
            ctx.fillRect(drawX, drawY + this.bobOffset, this.width, this.height);
        }
    }
}