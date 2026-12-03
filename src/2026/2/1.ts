const waypoints = 'roygbv';

export default function partOne(inputArray: string[]): number {
  let distanceTraveled = 0;
  let currentIndex = 0;

  inputArray.forEach((waypoint) => {
    const foundAt = waypoints.indexOf(waypoint);

    let distance = foundAt - currentIndex;
    if (foundAt <= currentIndex)
      distance = waypoints.length - currentIndex + foundAt;

    distanceTraveled += distance;
    currentIndex = foundAt;
  });

  return distanceTraveled;
}
