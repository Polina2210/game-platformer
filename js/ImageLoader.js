class ImageLoader {
    constructor() {
        this.images = {};
        this.loadedCount = 0;
        this.totalImages = 0;
        this.onProgress = null;
        this.onComplete = null;
    }
    
    queue(images) {
        this.totalImages = Object.keys(images).length;
        
        for (let [key, path] of Object.entries(images)) {
            this.loadImage(key, path);
        }
    }
    
    loadImage(key, path) {
        const img = new Image();
        img.src = path;
        
        img.onload = () => {
            this.images[key] = img;
            this.loadedCount++;
            
            if (this.onProgress) {
                this.onProgress(this.loadedCount, this.totalImages);
            }
            
            if (this.loadedCount === this.totalImages && this.onComplete) {
                this.onComplete(this.images);
            }
        };
        
        img.onerror = () => {
            console.error(`Не удалось загрузить изображение: ${path}`);
            this.loadedCount++;
        };
    }
    
    get(key) {
        return this.images[key];
    }
}