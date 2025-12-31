import React, { useEffect, useState } from "react";
import { GoogleMap, Marker, useJsApiLoader } from "@react-google-maps/api";

// --- Design Configuration ---
const WIDGET_SIZE = "200px"; // Slightly larger to accommodate more info
const THEME_CYAN = "#00f2ff";
const THEME_BLUE = "#0066ff";

const widgetContainerStyle: React.CSSProperties = {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    width: WIDGET_SIZE,
    height: WIDGET_SIZE,
    borderRadius: "16px",
    overflow: "hidden",
    zIndex: 1000,
    border: `2px solid ${THEME_CYAN}`,
    boxShadow: `0 0 15px ${THEME_BLUE}, inset 0 0 10px ${THEME_BLUE}`,
    background: "#000",
    transition: "all 0.3s ease", // Smooth glow transition
};

const hudOverlayStyle: React.CSSProperties = {
    position: "absolute",
    top: "0",
    left: "0",
    width: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    color: THEME_CYAN,
    zIndex: 1002,
    borderBottom: `1px solid ${THEME_CYAN}`,
    fontFamily: "monospace",
    pointerEvents: "none", // Allows mouse to click THROUGH the text onto the map
};

const LiveLocationWidget = () => {
    const { isLoaded, loadError } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: "AIzaSyCA88-clzNZXVYn-eRrUMxhJuupWOQ4Vg4",
    });

    const [position, setPosition] = useState<{ lat: number; lng: number } | null>(null);

    useEffect(() => {
        const watchId = navigator.geolocation.watchPosition(
            (pos) => {
                setPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude });
            },
            (err) => console.error("GPS Error:", err),
            { enableHighAccuracy: true }
        );
        return () => navigator.geolocation.clearWatch(watchId);
    }, []);

    const darkMapStyles = [
        { elementType: "geometry", stylers: [{ color: "#1a1a1a" }] },
        { elementType: "labels.text.stroke", stylers: [{ color: "#1a1a1a" }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#00f2ff" }, { opacity: 0.4 }] },
        { featureType: "road", elementType: "geometry", stylers: [{ color: "#333333" }] },
        { featureType: "water", elementType: "geometry", stylers: [{ color: "#000000" }] },
    ];

    if (loadError) return null;
    if (!isLoaded || !position) return null;

    return (
        <div
            className="hud-widget"
            style={widgetContainerStyle}
        >
            {/* Combined Header and Lat/Long - Top Aligned */}
            <div style={hudOverlayStyle}>
                <div style={{ fontSize: "10px", fontWeight: "bold", textAlign: "center", padding: "4px 0", letterSpacing: "1px" }}>
                    LIVE GPS FEED
                </div>
                <div style={{ fontSize: "8px", textAlign: "center", paddingBottom: "4px", opacity: 0.8 }}>
                    {position.lat.toFixed(5)}°N, {position.lng.toFixed(5)}°E
                </div>
            </div>

            <GoogleMap
                mapContainerStyle={{ width: "100%", height: "100%" }}
                center={position}
                zoom={15}
                options={{
                    disableDefaultUI: true,
                    // --- INTERACTIVE FEATURES ---
                    gestureHandling: "greedy", // Makes it scrollable/movable immediately
                    zoomControl: false,
                    styles: darkMapStyles,
                }}
            >
                <Marker position={position} />
            </GoogleMap>

            {/* Hover effect styling */}
            <style>{`
        .hud-widget:hover {
          transform: scale(1.02);
          box-shadow: 0 0 25px ${THEME_CYAN};
          cursor: grab;
        }
        .hud-widget:active {
          cursor: grabbing;
        }
      `}</style>
        </div>
    );
};

export default LiveLocationWidget;