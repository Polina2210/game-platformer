class CollisionSystem {
    
    static checkCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }
    
    static handlePlayerPlatformCollision(player, platform) {
        if (!this.checkCollision(player, platform)) {
            return null;
        }
        
        const overlapTop = (player.y + player.height) - platform.y;
        const overlapBottom = (platform.y + platform.height) - player.y;
        const overlapLeft = (player.x + player.width) - platform.x;
        const overlapRight = (platform.x + platform.width) - player.x;
        
        const minOverlap = Math.min(overlapTop, overlapBottom, overlapLeft, overlapRight);
        
        if (minOverlap === overlapTop && player.vy >= 0) {
            player.y = platform.y - player.height;
            player.vy = 0;
            player.onGround = true;
            return 'land';
        } else if (minOverlap === overlapBottom && player.vy < 0) {
            player.y = platform.y + platform.height;
            player.vy = 0;
            return 'head';
        } else if (minOverlap === overlapLeft && player.vx > 0) {
            player.x = platform.x - player.width;
            return 'side';
        } else if (minOverlap === overlapRight && player.vx < 0) {
            player.x = platform.x + platform.width;
            return 'side';
        }
        
        return null;
    }
    
    static checkCoinCollection(player, coin) {
        return this.checkCollision(player, coin) && !coin.collected;
    }
    
    // ========== ИСПРАВЛЕННЫЙ МЕТОД - враг должен подойти ближе ==========
    static checkEnemyCollision(player, enemy) {
        // Уменьшаем хитбокс врага (делаем его меньше)
        // Чем больше числа, тем ближе враг должен подойти
        const offsetX = 15;  // ← отступ слева и справа (15px с каждой стороны)
        const offsetY = 15;  // ← отступ сверху и снизу
        
        // Создаём уменьшенную зону поражения врага
        const enemyHitbox = {
            x: enemy.x + offsetX,
            y: enemy.y + offsetY,
            width: enemy.width - (offsetX * 2),   // ширина минус два отступа
            height: enemy.height - (offsetY * 2)  // высота минус два отступа
        };
        
        // Хитбокс игрока оставляем без изменений
        const playerHitbox = {
            x: player.x,
            y: player.y,
            width: player.width,
            height: player.height
        };
        
        // Проверяем столкновение уменьшенного хитбокса врага с игроком
        return playerHitbox.x < enemyHitbox.x + enemyHitbox.width &&
               playerHitbox.x + playerHitbox.width > enemyHitbox.x &&
               playerHitbox.y < enemyHitbox.y + enemyHitbox.height &&
               playerHitbox.y + playerHitbox.height > enemyHitbox.y;
    }
    // ====================================================================
}