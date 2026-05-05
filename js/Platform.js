class Platform {
    constructor(x, y, width, height, type = 'normal', textures = null) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.type = type;
        this.textures = textures;
        
        this.originalX = x;
        this.moveSpeed = 0.8;
        this.moveRange = 50;
        this.moveDirection = 1;
        this.hitsRemaining = type === 'breakable' ? 2 : Infinity;
    }
    
    update() {
        if (this.type === 'moving') {
            this.x += this.moveSpeed * this.moveDirection;
            if (Math.abs(this.x - this.originalX) > this.moveRange) {
                this.moveDirection *= -1;
            }
        }
    }
    
    hit() {
        if (this.type === 'breakable') {
            this.hitsRemaining--;
            return this.hitsRemaining <= 0;
        }
        return false;
    }
    
    draw(ctx, cameraY, cameraX = 0) {
        const drawX = this.x - cameraX;
        const drawY = this.y - cameraY;
        
        if (drawY + this.height < 0 || drawY > ctx.canvas.height) return;
        if (drawX + this.width < 0 || drawX > ctx.canvas.width) return;
        
        let texture = null;
        if (this.textures) {
            switch(this.type) {
                case 'moving':
                    texture = this.textures.moving;
                    break;
                case 'breakable':
                    texture = this.textures.breakable;
                    break;
                default:
                    texture = this.textures.normal;
            }
        }
        
        if (texture && texture.complete) {
            ctx.drawImage(texture, drawX, drawY, this.width, this.height);
        } else {
            let fillColor;
            switch(this.type) {
                case 'moving':
                    fillColor = '#9b59b6';
                    break;
                case 'breakable':
                    fillColor = '#e67e22';
                    break;
                default:
                    fillColor = '#2ecc71';
            }
            ctx.fillStyle = fillColor;
            ctx.fillRect(drawX, drawY, this.width, this.height);
        }
        
        if (this.type === 'breakable' && this.hitsRemaining === 1) {
            ctx.fillStyle = 'rgba(255, 200, 0, 0.7)';
            ctx.fillRect(drawX, drawY + this.height - 8, this.width, 8);
        }
    }
}