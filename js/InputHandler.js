class InputHandler {
    constructor() {
        this.keys = {
            left: false,
            right: false,
            up: false,
            down: false
        };
        
        this.initEventListeners();
    }
    
    initEventListeners() {
        window.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft': case 'a': case 'A':
                    this.keys.left = true;
                    break;
                case 'ArrowRight': case 'd': case 'D':
                    this.keys.right = true;
                    break;
                case 'ArrowUp': case 'w': case 'W': case ' ':
                    this.keys.up = true;
                    e.preventDefault();
                    break;
                case 'ArrowDown': case 's': case 'S':
                    this.keys.down = true;
                    break;
                case 'r': case 'R':
                    // Рестарт обрабатывается в Game.js
                    break;
            }
        });
        
        window.addEventListener('keyup', (e) => {
            switch(e.key) {
                case 'ArrowLeft': case 'a': case 'A':
                    this.keys.left = false;
                    break;
                case 'ArrowRight': case 'd': case 'D':
                    this.keys.right = false;
                    break;
                case 'ArrowUp': case 'w': case 'W': case ' ':
                    this.keys.up = false;
                    break;
                case 'ArrowDown': case 's': case 'S':
                    this.keys.down = false;
                    break;
            }
        });
    }
    
    isPressed(key) {
        return this.keys[key] || false;
    }
}