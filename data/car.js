class Car {
  brand;
  model;
  speed = 0;
  isTrunkOpen = false;

  constructor(carDetails) {
    this.brand = carDetails.brand,
    this.model = carDetails.model,
    this.speed = carDetails.speed
    this.isTrunkOpen = carDetails.isTrunkOpen
  }

  displayInfo() {
    console.log(`${this.brand} ${this.model}, Speed: ${this.speed} km/h ${this.isTrunkOpen}`)
  }

  go() {
    if (this.isTrunkOpen === true) {
      return;
    }

    this.speed += 5;

    if (this.speed > 200) {
      this.speed = 200;
    }
  }

  brake() {
    this.speed -= 5;
    if (this.speed < 0) {
      this.speed = 0;
    }
  }

  openTrunk() {
    if (this.speed > 0) {
      return this.isTrunkOpen = false;
    }
    this.isTrunkOpen = true;
  }

  closeTrunk() {
    this.isTrunkOpen = false;
  }
}

const car1 = new Car({
  brand: 'Toyota',
  model: 'Corolla',
});

const car2 = new Car({
  brand: 'Tesla',
  model: 'Model 3',
});


car1.displayInfo();
car2.displayInfo();