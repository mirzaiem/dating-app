import { distanceKm, formatDistance } from "./location";

describe("location utils", () => {
  it("computes distance between two points", () => {
    const toronto = { latitude: 43.6532, longitude: -79.3832 };
    const ottawa = { latitude: 45.4215, longitude: -75.6972 };
    const d = distanceKm(toronto, ottawa);
    expect(d).toBeGreaterThan(300);
    expect(d).toBeLessThan(500);
  });

  it("returns zero for identical points", () => {
    const p = { latitude: 43.6532, longitude: -79.3832 };
    expect(distanceKm(p, p)).toBe(0);
  });

  it("formats distance", () => {
    expect(formatDistance(0.4)).toBe("400 m");
    expect(formatDistance(5)).toBe("5 km");
    expect(formatDistance(12.7)).toBe("13 km");
  });
});
