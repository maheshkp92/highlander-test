import { render, screen } from "@testing-library/react";
import GameMap from "../src/GameMap";

// Mock config
jest.mock("../src/config", () => ({
  config: {
    goalRadius: 100,
    goalThreshold: 10,
    tileUrl: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  },
}));

// Mock geolib
jest.mock("geolib", () => ({
  getDistance: jest.fn(() => 5),
  computeDestinationPoint: jest.fn(() => ({
    latitude: 12.34,
    longitude: 56.78,
  })),
}));

describe("GameMap", () => {
  beforeEach(() => {
    // @ts-ignore
    global.navigator.geolocation = {
      watchPosition: (cb: any) => {
        cb({
          coords: {
            latitude: 10,
            longitude: 20,
          },
        });
        return 1;
      },
      clearWatch: jest.fn(),
    };
  });

  test("shows loading message before location is set", () => {
    // Remove geolocation for this test
    // @ts-ignore
    global.navigator.geolocation = undefined;
    render(<GameMap />);
    expect(screen.getByText(/Fetching location/i)).toBeInTheDocument();
  });

  test("renders player marker when location is available", async () => {
    render(<GameMap />);
    expect(await screen.findByAltText("Player")).toBeInTheDocument();
  });

  test("renders goal marker when goal is set", async () => {
    render(<GameMap />);
    expect(await screen.findByAltText("Goal")).toBeInTheDocument();
  });

  test("shows goal reached feedback when player is at goal", async () => {
    render(<GameMap />);
    expect(await screen.findByText(/Goal Reached/i)).toBeInTheDocument();
  });
});