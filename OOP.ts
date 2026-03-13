class Item{
    private itemName !: string;
    private itemPrice !: number;

    constructor(name: string, price: number) {
        this.setItemName (name);
        this.setItemPrice (price);
    }
    
        // Getter for itemName
        public getItemName(): string {
            return this.itemName;
        }

        // Setter for itemName
        public setItemName(name: string): void {
            this.itemName = name;
        }

        // Getter for itemPrice
        public getItemPrice(): number {
            return this.itemPrice;
        }

        // Setter for itemPrice
    public setItemPrice(price: number): void {
        if (price <= 0) {
                throw new Error ("price must be greater than zero!")
            }
            this.itemPrice = price;
    }
}

let item1 = new Item("Pen", 2);

console.log(item1.getItemName());
console.log(item1.getItemPrice());


console.log("--------------------------------------");






interface Volume{
    volume(): number;

}

abstract class Shape{
    public abstract area(): number;
    public abstract perimeter(): number;
}



class Rectangle extends Shape{
    
    public width !: number;
    public length !: number;

    constructor(width: number, length: number) {
        super();
        this.width = width;
        this.length = length
    }
    public area(): number {
        return this.width * this.length;
    }

    public perimeter(): number {
        return 2 * (this.width + this.length);
    }
}



class Square extends Shape{

    public side !: number;

    constructor(side: number) {
        super();
        this.side = side;
    }

    public area(): number {
        return this.side * this.side;
    }

    public perimeter(): number {
        return 4 * this.side;
    }
}



class Circle extends Shape{

    public radius !: number;

    public constructor(radius: number) {
        super();
        this.radius = radius;
    }

    public area(): number {
        return Math.PI * this.radius * this.radius;
    }
    public perimeter(): number {
        return 2 * Math.PI * this.radius;
    }
}



class Cube extends Shape implements Volume{
    public side !: number;

    constructor(side: number) {
        super();
        this.side = side;
    }

    public area(): number {
        // Surface area of a cube: 6 * side^2
        return 6 * this.side * this.side;
    }

    public perimeter(): number {
        // Perimeter of all edges: 12 * side
        return 12 * this.side;
    }

    public volume(): number {
        // Volume of a cube: side^3
        return this.side * this.side * this.side;
    }
}



class Cylinder extends Shape implements Volume{
    public raduis!: number;
    public height!: number;

    constructor(raduis: number, height: number) {
        super();
        this.raduis = raduis;
        this.height = height;
    }

    public area(): number {
        // Surface area = 2πr(h + r)
        return 2 * Math.PI * this.raduis * (this.height + this.raduis);
    }

    public perimeter(): number {
        // Circumference of base circle
        return 2 * Math.PI * this.raduis;
    }

    public volume(): number {
        // Volume = πr^2h
        return Math.PI * this.raduis * this.raduis * this.height;
    }
}


let rectangle = new Rectangle(5, 10);
let square = new Square(4);
let circle = new Circle(3);
let cube = new Cube(5);
let cylinder = new Cylinder(3, 5);

console.log(rectangle);
console.log(square);
console.log(circle);
console.log(cube);
console.log(cylinder);

console.log("----------------------------------------");

let shape: Shape;

shape = new Rectangle(10, 20);
console.log(shape);

shape = new Square(15);
console.log(shape);

shape = new Circle(5);
console.log(shape);

shape = new Cube(10);
console.log(shape);

shape = new Cylinder(5, 10);
console.log(shape);

console.log("------------------------");

let shapes: Shape[] = [
    new Circle(5),
    new Square(5),
    new Cube(5),
    new Cylinder(5, 6),
    new Rectangle(5, 6)
];

console.log(shapes);

console.log("----------------------------");





    

/*
Shape:

        area()
        perimeter()
Rectangle :
        width
        lenthg

Square: 
        side

Circle
        radius

Cube 
        side 
Cylinder
        radius
        height()
*/