class Coin {
    constructor(x, y, sprite = null) {
        this.x = x;
        this.y = y;
        this.width = 32;
        this.height = 32;
        this.collected = false;
        this.animationOffset = Math.random() * Math.PI * 2;
        this.sprite = sprite;
    }
    
    collect() {
        if (!this.collected) {
            this.collected = true;
            return 10;
        }
        return 0;
    }
    
    draw(ctx, cameraY, cameraX = 0) {
        if (this.collected) return;
        
        const drawX = this.x - cameraX;
        const drawY = this.y - cameraY;
        
        if (drawY + this.height < 0 || drawY > ctx.canvas.height) return;
        if (drawX + this.width < 0 || drawX > ctx.canvas.width) return;
        
        const bounce = Math.sin(Date.now() * 0.005 + this.animationOffset) * 3;
        
        if (this.sprite && this.sprite.complete) {
            ctx.drawImage(this.sprite, drawX, drawY + bounce, this.width, this.height);
        } else {
            ctx.fillStyle = '#ffd700';
            ctx.beginPath();
            ctx.ellipse(drawX + this.width/2, drawY + this.height/2 + bounce,
                       this.width/2, this.height/2, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}