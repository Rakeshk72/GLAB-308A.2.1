// PART 1: Humble Beginnings
// ==============================

const adventurer = {
  name: "Robin",
  health: 10,
  inventory: ["sword", "potion", "artifact"],

  companion: {
    name: "Leo",
    type: "Cat",

    companion: {
      name: "Frank",
      type: "Flea",
      inventory: ["small hat", "sunglasses"]
    }
  },

  roll(mod = 0) {
    const result = Math.floor(Math.random() * 20) + 1 + mod;
    console.log(`${this.name} rolled a ${result}.`);
    return result;
  }
};

console.log("===== Part 1: Basic Object =====");
console.log(adventurer.name);
console.log(adventurer.inventory[0]);

for (let item of adventurer.inventory) {
  console.log(`Robin has: ${item}`);
}

adventurer.roll();


// ==============================
// PART 2: Character Class
// ==============================

class Character {
  static MAX_HEALTH = 100;

  constructor(name) {
    this.name = name;
    this.health = Character.MAX_HEALTH;
    this.inventory = [];
  }

  roll(mod = 0) {
    const result = Math.floor(Math.random() * 20) + 1 + mod;
    console.log(`${this.name} rolled a ${result}.`);
    return result;
  }
}


// ==============================
// PART 3: Adventurer and Companion Classes
// ==============================

class Adventurer extends Character {
  static ROLES = ["Fighter", "Healer", "Wizard"];

  constructor(name, role) {
    super(name);

    if (!Adventurer.ROLES.includes(role)) {
      throw new Error(`${role} is not a valid role.`);
    }

    this.role = role;
    this.inventory.push("bedroll", "50 gold coins");
  }

  scout() {
    console.log(`${this.name} is scouting ahead...`);
    this.roll();
  }

  attack() {
    console.log(`${this.name} attacks with courage!`);
  }

  duel(opponent) {
    console.log(`===== Duel: ${this.name} vs ${opponent.name} =====`);

    while (this.health > 50 && opponent.health > 50) {
      const myRoll = this.roll();
      const opponentRoll = opponent.roll();

      if (myRoll > opponentRoll) {
        opponent.health--;
        console.log(`${opponent.name} loses 1 health.`);
      } else if (opponentRoll > myRoll) {
        this.health--;
        console.log(`${this.name} loses 1 health.`);
      } else {
        console.log("It is a tie. No one loses health.");
      }

      console.log(`${this.name} health: ${this.health}`);
      console.log(`${opponent.name} health: ${opponent.health}`);
      console.log("------------------------");
    }

    if (this.health > 50) {
      console.log(`${this.name} wins the duel!`);
    } else {
      console.log(`${opponent.name} wins the duel!`);
    }
  }
}

class Companion extends Character {
  constructor(name, type) {
    super(name);
    this.type = type;
  }

  help() {
    console.log(`${this.name} the ${this.type} is helping!`);
  }
}


// ==============================
// PART 4: Create Robin and Companions
// ==============================

const robin = new Adventurer("Robin", "Fighter");

robin.inventory.push("sword", "potion", "artifact");

robin.companion = new Companion("Leo", "Cat");
robin.companion.companion = new Companion("Frank", "Flea");
robin.companion.companion.inventory.push("small hat", "sunglasses");

console.log("===== Part 4: Robin Created with Classes =====");
console.log(robin);
robin.scout();
robin.companion.help();


// ==============================
// PART 5: Factory
// ==============================

class AdventurerFactory {
  constructor(role) {
    this.role = role;
    this.adventurers = [];
  }

  generate(name) {
    const newAdventurer = new Adventurer(name, this.role);
    this.adventurers.push(newAdventurer);
    return newAdventurer;
  }

  findByIndex(index) {
    return this.adventurers[index];
  }

  findByName(name) {
    return this.adventurers.find((adventurer) => adventurer.name === name);
  }
}

console.log("===== Part 5: Factory Example =====");

const healers = new AdventurerFactory("Healer");

const sara = healers.generate("Sara");
const mike = healers.generate("Mike");

console.log(healers.adventurers);
console.log(healers.findByName("Sara"));


// ==============================
// PART 6: Duel
// ==============================

console.log("===== Part 6: Duel Example =====");

const wizard = new Adventurer("Alex", "Wizard");

robin.duel(wizard);