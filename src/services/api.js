const delay = (data, time = 1000) =>
  new Promise((res) => setTimeout(() => res(data), time));

export const fetchGold = () =>
  delay({
    name: "Gold",
    price: 6200,
    open: 6100,
    close: 6150,
    time: new Date().toLocaleTimeString(),
  });

export const fetchSilver = () =>
  delay({
    name: "Silver",
    price: 75,
    open: 70,
    close: 72,
    time: new Date().toLocaleTimeString(),
  });

export const fetchPlatinum = () =>
  delay({
    name: "Platinum",
    price: 2500,
    open: 2400,
    close: 2450,
    time: new Date().toLocaleTimeString(),
  });

export const fetchPalladium = () =>
  delay({
    name: "Palladium",
    price: 3000,
    open: 2900,
    close: 2950,
    time: new Date().toLocaleTimeString(),
  });