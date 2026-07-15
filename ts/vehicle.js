"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Implement the Vehicle interface using the Car class
class Car {
    make;
    model;
    year;
    // Constructor to initialize properties
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Implement the start method
    start() {
        console.log("Car engine started");
    }
}
// Create an instance of the Car class
const myCar = new Car("Toyota", "Camry", 2022);
// Call the start method
myCar.start();
//# sourceMappingURL=vehicle.js.map