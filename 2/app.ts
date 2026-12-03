import stops from "./data.ts";

function calculateDistance(stops: string[]) {
  const stopOrder = ["r", "o", "y", "g", "b", "v"];
  let totalDistance = 0;

  stops.forEach((curr, index) => {
    const prev = index === 0 ? "r" : stops[index - 1];

    if (prev === curr) {
      totalDistance += 6;
      return;
    }

    const prevIndex = stopOrder.indexOf(prev);
    const currentIndex = stopOrder.indexOf(curr);

    if (prevIndex < currentIndex) {
      totalDistance += currentIndex - prevIndex;
      return;
    }

    if (prevIndex > currentIndex) {
      const stopsLeft = stopOrder.length - prevIndex;
      totalDistance += currentIndex + stopsLeft;
    }
  });

  return totalDistance;
}

console.log(calculateDistance(stops));

const stopMap: Record<string, string[]> = {
  r: [],
  v: [],
  b: [],
  g: [],
  y: [],
  o: [],
};

for (const stop of stops) {
  stopMap[stop].push(stop);
}

const newStops = Object.values(stopMap).flat();

console.log(calculateDistance(newStops));
