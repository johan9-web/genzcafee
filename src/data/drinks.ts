export type Drink = {
  name: string;
  price: number;
  blurb: string;
};

export const DRINKS: Drink[] = [
  {
    name: "Brown Sugar Oat Latte",
    price: 249,
    blurb: "Double shot · oat milk · brown sugar",
  },
  {
    name: "Slow-Steep Cold Brew",
    price: 199,
    blurb: "18-hour steep · chocolatey · silky",
  },
  {
    name: "Classic Cappuccino",
    price: 179,
    blurb: "Double shot · velvet microfoam",
  },
  {
    name: "Espresso Tonic",
    price: 219,
    blurb: "Double shot · Indian tonic · orange",
  },
  {
    name: "Ceremonial Matcha Latte",
    price: 259,
    blurb: "Stone-ground · oat milk · lightly sweet",
  },
  {
    name: "Strawberry Matcha Cloud",
    price: 279,
    blurb: "Strawberry cold foam · ceremonial matcha",
  },
  {
    name: "Dirty Matcha",
    price: 269,
    blurb: "Ceremonial matcha · espresso shot",
  },
  {
    name: "Biscoff Milkshake",
    price: 239,
    blurb: "Biscoff · vanilla · oat milk",
  },
  {
    name: "Aam Panna Cooler",
    price: 189,
    blurb: "Raw mango · mint · sparkling",
  },
];

export function getDrink(name: string): Drink {
  return (
    DRINKS.find((d) => d.name === name) ?? {
      name,
      price: 199,
      blurb: "Made to order · worth the wait",
    }
  );
}

export function randomDrink(): Drink {
  return DRINKS[Math.floor(Math.random() * DRINKS.length)];
}
