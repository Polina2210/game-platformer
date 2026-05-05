window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    
    if (!canvas.getContext) {
        console.error('Canvas не поддерживается в этом браузере');
        return;
    }
    
    const game = new Game(canvas);
    
    // Флаг для однократной активации
    let soundActivated = false;
    
    function activateSound() {
        if (!soundActivated && game && game.soundManager) {
            soundActivated = true;
            game.soundManager.enableSound();
            console.log('🔊 Звук и музыка активированы!');
        }
    }
    
    // Активация по клику и по клавише
    document.addEventListener('click', activateSound);
    document.addEventListener('keydown', activateSound);
    
    console.log('==================================================');
    console.log('🎮 Игра "Pixel Jumper" запущена!');
    console.log('📅 Разработчик: AI Assistant');
    console.log('⏱️ Время создания: 3 дня');
    console.log('==================================================');
    console.log('Управление:');
    console.log('  ◀  ▶  - A/D или стрелки');
    console.log('  ▲ / Пробел - прыжок');
    console.log('  R - перезапуск уровня');
    console.log('==================================================');
    console.log('🔊 Нажмите любую клавишу или кликните мышкой, чтобы включить музыку и звук!');
});