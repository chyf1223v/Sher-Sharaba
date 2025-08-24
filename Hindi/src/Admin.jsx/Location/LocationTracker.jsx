import React, { useState, useEffect } from "react";

const LiveLocation = () => {
  const [position, setPosition] = useState(null);
  const [error, setError] = useState(null);
  const [watchId, setWatchId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tracking, setTracking] = useState(false);

  const startTracking = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setPosition({ latitude, longitude });
        setLoading(false);
        setTracking(true);

        const id = navigator.geolocation.watchPosition(
          (watchPos) => {
            const { latitude, longitude } = watchPos.coords;
            setPosition({ latitude, longitude });
            setError(null);
          },
          (err) => {
            console.error("Watch error:", err);
            setError("Tracking failed. Please check your location settings.");
          },
          {
            enableHighAccuracy: true,
            timeout: 20000,
            maximumAge: 0,
          }
        );

        setWatchId(id);
      },
      (err) => {
        console.error("Initial error:", err);
        setError("Unable to get location. Please allow access.");
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 20000,
        maximumAge: 0,
      }
    );
  };

  const stopTracking = () => {
    if (watchId) {
      navigator.geolocation.clearWatch(watchId);
      setWatchId(null);
    }
    setTracking(false);
    setPosition(null);
  };

  useEffect(() => {
    return () => {
      if (watchId) navigator.geolocation.clearWatch(watchId);
    };
  }, [watchId]);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-sm p-6">
        <h2 className="text-xl font-semibold text-blue-600 text-center mb-4">
          Live Location Tracker
        </h2>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 mb-4 rounded">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center mb-4 text-gray-700">
            <div className="animate-spin inline-block mr-2 w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
            Getting accurate location...
          </div>
        ) : position ? (
          <div className="mb-4 text-gray-700">
            <p>
              <strong>Latitude:</strong>{" "}
              {position.latitude.toFixed(8)}
            </p>
            <p>
              <strong>Longitude:</strong>{" "}
              {position.longitude.toFixed(8)}
            </p>
          </div>
        ) : tracking ? (
          <p className="text-center text-sm text-gray-500 mb-4">
            Waiting for location update...
          </p>
        ) : null}

        <div className="flex justify-between">
          <button
            onClick={startTracking}
            disabled={tracking || loading}
            className={`px-4 py-2 rounded text-white font-medium ${
              tracking || loading
                ? "bg-green-300 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            Start Tracking
          </button>
          <button
            onClick={stopTracking}
            disabled={!tracking}
            className={`px-4 py-2 rounded text-white font-medium ${
              !tracking
                ? "bg-red-300 cursor-not-allowed"
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            Stop
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveLocation;
