import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Play, Square, AlertTriangle, Eye, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

interface DetectionDashboardProps {
  onBack: () => void;
  userName: string;
}

export const DetectionDashboard = ({ onBack, userName }: DetectionDashboardProps) => {
  const [isDetecting, setIsDetecting] = useState(false);
  const [alertStatus, setAlertStatus] = useState<"none" | "drowsy" | "head-tilt">("none");
  const [videoError, setVideoError] = useState(false);

  // -------------------- Alert Counters --------------------
  const [yawnCount, setYawnCount] = useState(0);
  const [sleepCount, setSleepCount] = useState(0);
  const [headTiltCount, setHeadTiltCount] = useState(0);

  // -------------------- Flash effect refs --------------------
  const prevYawn = useRef(0);
  const prevSleep = useRef(0);
  const prevHeadTilt = useRef(0);

  const [flashYawn, setFlashYawn] = useState(false);
  const [flashSleep, setFlashSleep] = useState(false);
  const [flashHeadTilt, setFlashHeadTilt] = useState(false);

  // -------------------- Poll Backend --------------------
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (isDetecting) {
      interval = setInterval(async () => {
        try {
          const countRes = await fetch("/get_alert_counts");
          const counts = await countRes.json();

          let currentAlert: "none" | "drowsy" | "head-tilt" = "none";
          if (counts.sleep > prevSleep.current) currentAlert = "drowsy";
          else if (counts.head_tilt > prevHeadTilt.current) currentAlert = "head-tilt";

          setAlertStatus(currentAlert);

          if (counts.yawn > prevYawn.current) {
            setFlashYawn(true);
            setTimeout(() => setFlashYawn(false), 800);
          }
          if (counts.sleep > prevSleep.current) {
            setFlashSleep(true);
            setTimeout(() => setFlashSleep(false), 800);
          }
          if (counts.head_tilt > prevHeadTilt.current) {
            setFlashHeadTilt(true);
            setTimeout(() => setFlashHeadTilt(false), 800);
          }

          prevYawn.current = counts.yawn;
          prevSleep.current = counts.sleep;
          prevHeadTilt.current = counts.head_tilt;

          setYawnCount(counts.yawn || 0);
          setSleepCount(counts.sleep || 0);
          setHeadTiltCount(counts.head_tilt || 0);
        } catch (err) {
          console.error("Error fetching alert or counts:", err);
        }
      }, 1000);
    } else {
      setAlertStatus("none");
    }

    return () => clearInterval(interval);
  }, [isDetecting]);

  const handleStartDetection = () => {
    setIsDetecting(!isDetecting);
    setVideoError(false);
  };

  // -------------------- Navigate to Dashboard --------------------
  const goToDashboard = () => {
    window.location.href = "http://127.0.0.1:5000/dashboard";
  };

  return (
    <div className="space-y-6 relative">
      {/* Status Alerts */}
      {alertStatus !== "none" && (
        <Alert
          variant={alertStatus === "drowsy" ? "destructive" : "default"}
          className={cn(
            "border-2 animate-pulse-slow",
            alertStatus === "drowsy" && "border-destructive bg-destructive/10",
            alertStatus === "head-tilt" && "border-warning bg-warning/10"
          )}
        >
          <AlertTriangle className="h-5 w-5" />
          <AlertTitle className="text-lg font-bold">
            {alertStatus === "drowsy" ? "DROWSINESS DETECTED!" : "HEAD TILT DETECTED"}
          </AlertTitle>
          <AlertDescription>
            {alertStatus === "drowsy"
              ? "Driver appears drowsy. Emergency contacts are being notified."
              : "Abnormal head position detected. Please stay alert."}
          </AlertDescription>
        </Alert>
      )}

      <Card className="border-border shadow-elevated">
        <CardHeader>
          <CardTitle className="text-2xl flex items-center gap-2">
            <Eye className="h-6 w-6 text-primary" />
            Detection Dashboard
          </CardTitle>
          <p className="text-muted-foreground">Welcome, {userName}</p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Video Feed */}
          <div className="relative w-full h-[500px] bg-secondary rounded-lg overflow-hidden border-2 border-border">
            {isDetecting ? (
              videoError ? (
                <div className="w-full h-full flex items-center justify-center bg-secondary">
                  <p className="text-muted-foreground">Waiting for video feed from backend...</p>
                </div>
              ) : (
                <img
                  src="/video_feed"
                  alt="Live video feed"
                  className="w-full h-full object-cover"
                  onError={() => setVideoError(true)}
                />
              )
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center space-y-4">
                  <Eye className="h-16 w-16 text-muted-foreground mx-auto" />
                  <p className="text-muted-foreground text-lg">
                    Click "Start Detection" to begin monitoring
                  </p>
                </div>
              </div>
            )}

            {/* Status Indicator */}
            <div className="absolute top-4 right-4">
              <div
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm",
                  isDetecting
                    ? "bg-success/20 text-success"
                    : "bg-secondary/80 text-muted-foreground"
                )}
              >
                <div
                  className={cn(
                    "w-3 h-3 rounded-full",
                    isDetecting ? "bg-success animate-pulse" : "bg-muted-foreground"
                  )}
                />
                <span className="font-semibold">
                  {isDetecting ? "MONITORING" : "INACTIVE"}
                </span>
              </div>
            </div>
          </div>

          {/* ------------------- Alert Counters ------------------- */}
          <div className="grid grid-cols-3 gap-4 mt-4">
            <Card className={cn("bg-secondary border-border", flashYawn && "animate-pulse")}>
              <CardContent className="pt-6 text-center">
                <p className="text-3xl font-bold text-red-500">{yawnCount}</p>
                <p className="text-sm text-muted-foreground mt-2">Yawn Alerts</p>
              </CardContent>
            </Card>

            <Card className={cn("bg-secondary border-border", flashSleep && "animate-pulse")}>
              <CardContent className="pt-6 text-center">
                <p className="text-3xl font-bold text-blue-500">{sleepCount}</p>
                <p className="text-sm text-muted-foreground mt-2">Sleep Alerts</p>
              </CardContent>
            </Card>

            <Card className={cn("bg-secondary border-border", flashHeadTilt && "animate-pulse")}>
              <CardContent className="pt-6 text-center">
                <p className="text-3xl font-bold text-yellow-500">{headTiltCount}</p>
                <p className="text-sm text-muted-foreground mt-2">Head Tilt Alerts</p>
              </CardContent>
            </Card>
          </div>

          {/* Control Button */}
          <Button
            onClick={handleStartDetection}
            size="lg"
            className={cn(
              "w-full text-lg font-semibold shadow-glow",
              isDetecting &&
                "bg-destructive hover:bg-destructive/90 text-destructive-foreground"
            )}
          >
            {isDetecting ? (
              <>
                <Square className="mr-2 h-5 w-5" />
                Stop Detection
              </>
            ) : (
              <>
                <Play className="mr-2 h-5 w-5" />
                Start Detection
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* 🟢 Floating Dashboard Button */}
      <Button
        onClick={goToDashboard}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg hover:scale-105 transition-transform duration-300"
      >
        <BarChart3 className="mr-2 h-5 w-5" />
        View Dashboard
      </Button>
    </div>
  );
};
