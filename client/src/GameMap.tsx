import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useEffect, useState } from "react";
import * as geolib from "geolib";
import { config } from "./config";
import { generateTraceId, sendLogToServer } from "./utils/helper";

interface Location {
  lat: number;
  lng: number;
}

const GOAL_RADIUS_METERS = config.goalRadius;
const GOAL_THRESHOLD_METERS = config.goalThreshold;

export default function GameMap() {
  const [player, setPlayer] = useState<Location | null>(null);
  const [goal, setGoal] = useState<Location | null>(null);
  const [goalReached, setGoalReached] = useState(false);
  const [traceId] = useState<string>(generateTraceId());

  // Track player location
  useEffect(() => {
    if (!navigator.geolocation) return;
    const watchId = navigator.geolocation.watchPosition((pos) => {
      const newLoc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      setPlayer(newLoc);
      console.log(`Player location updated: ${JSON.stringify(newLoc)}`);
      sendLogToServer(`Player location updated:`, traceId);

      // Check goal reached
      if (goal) {
        const dist = geolib.getDistance(newLoc, goal);
        sendLogToServer(`Distance to goal: ${dist} meters`, traceId);

        if (dist <= GOAL_THRESHOLD_METERS) {
          setGoalReached(true);
          sendLogToServer(`Goal reached!`, traceId);
        }
      }
    });
    return () => navigator.geolocation.clearWatch(watchId);
  }, [goal]);

  // Generate goal relative to player at start
  useEffect(() => {
    if (player && !goal) {
      const randomGoal = geolib.computeDestinationPoint(
        player,
        Math.random() * GOAL_RADIUS_METERS,
        Math.random() * 360
      );
      setGoal({ lat: randomGoal.latitude, lng: randomGoal.longitude });
      sendLogToServer(`Goal generated:`, traceId, {
        latitude: randomGoal.latitude,
        longitude: randomGoal.longitude,
      });
    }
  }, [player, goal]);

  if (!player) {
    sendLogToServer(`Waiting for player location...`, traceId);
    return <p>Fetching location...</p>;
  }

  return (
    <MapContainer
      center={[player.lat, player.lng]}
      zoom={15}
      style={{ height: "100vh", width: "100%" }}
    >
      <TileLayer url={config.tileUrl} />

      {/* Player Marker */}
      <Marker position={[player.lat, player.lng]}>
        <Popup><img src="/ball.png" alt="Player" style={{ width: "40px", height: "40px" }} /></Popup>
      </Marker>

      {/* Goal Marker */}
      {goal && (
        <Marker position={[goal.lat, goal.lng]}>
          <Popup><img src="/goal.png" alt="Goal" style={{ width: "40px", height: "40px" }} /></Popup>
        </Marker>
      )}

      {/* Goal Reached Feedback */}
      {goalReached && (
        <div className="absolute top-5 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-xl shadow">
          🎉 Goal Reached!
        </div>
      )}
    </MapContainer>
  );
}
