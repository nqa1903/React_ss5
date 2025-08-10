class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getWidth() {
        return this.width;
    }
    getHeight() {
        return this.height;
    }
    setWidth(width) {
        this.width = width;
    }
    setHeight(height) {
        this.height = height;
    }
    getArea() {
        return this.width * this.height;
    }
    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}
const rect = new Rectangle(5, 10);
console.log("Width:", rect.getWidth());
console.log("Height:", rect.getHeight());
console.log("Perimeter:", rect.getPerimeter());
console.log("Area:", rect.getArea());
rect.setWidth(8);
rect.setHeight(12);
console.log("Updated Width:", rect.getWidth());
console.log("Updated Height:", rect.getHeight());
console.log("Updated Perimeter:", rect.getPerimeter());
console.log("Updated Area:", rect.getArea());
