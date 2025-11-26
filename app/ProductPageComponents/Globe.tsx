"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Globe, { GlobeMethods } from "react-globe.gl";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SparkleBackground from "./SparkleBackground";

gsap.registerPlugin(ScrollTrigger);

// Vertex shader - passes normal vector to fragment shader
const atmosphereVertexShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

// Fragment shader - creates the gradient glow effect
const atmosphereFragmentShader = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  uniform vec3 uColor1;
  uniform vec3 uColor2;

  void main() {
    // Create a sharper, thinner rim glow
    float intensity = pow(0.5 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.5);
    
    // Blend colors vertically (top to bottom)
    float blend = (normalize(vPosition).x + 1.0) / 2.0;
    vec3 color = mix(uColor1, uColor2, blend);
    
    // Thin, bright border
    gl_FragColor = vec4(color, intensity * 2.0);
  }
`;

interface StockPoint {
  id: string;
  company: string;
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  position: [number, number, number];
  lat: number;
  lng: number;
}

const stockData: StockPoint[] = [
  {
    id: "1",
    company: "Apple Inc.",
    symbol: "AAPL",
    price: 175.43,
    change: 2.15,
    changePercent: 1.24,
    position: [0, 0, 0],
    lat: 37.3349,
    lng: -122.009,
  },
  {
    id: "2",
    company: "Microsoft Corp",
    symbol: "MSFT",
    price: 378.85,
    change: -1.23,
    changePercent: -0.32,
    position: [0, 0, 0],
    lat: 47.6401,
    lng: -122.1295,
  },
  {
    id: "3",
    company: "Tesla Inc.",
    symbol: "TSLA",
    price: 248.5,
    change: 12.3,
    changePercent: 5.21,
    position: [0, 0, 0],
    lat: 30.2672,
    lng: -97.7431,
  },
  {
    id: "4",
    company: "Google",
    symbol: "GOOGL",
    price: 138.21,
    change: -0.89,
    changePercent: -0.64,
    position: [0, 0, 0],
    lat: 34.0522,
    lng: -118.2437,
  },
  {
    id: "5",
    company: "Amazon",
    symbol: "AMZN",
    price: 145.86,
    change: 3.42,
    changePercent: 2.4,
    position: [0, 0, 0],
    lat: 39.7392,
    lng: -104.9903,
  },
  {
    id: "6",
    company: "NVIDIA Corp",
    symbol: "NVDA",
    price: 875.28,
    change: 15.67,
    changePercent: 1.82,
    position: [0, 0, 0],
    lat: 33.4484,
    lng: -112.074,
  },
  {
    id: "7",
    company: "Meta Platforms",
    symbol: "META",
    price: 327.54,
    change: -2.18,
    changePercent: -0.66,
    position: [0, 0, 0],
    lat: 36.1627,
    lng: -115.1391,
  },
  {
    id: "8",
    company: "Netflix Inc.",
    symbol: "NFLX",
    price: 445.03,
    change: 8.91,
    changePercent: 2.04,
    position: [0, 0, 0],
    lat: 29.7604,
    lng: -95.3698,
  },
  {
    id: "9",
    company: "New York Stock Exchange",
    symbol: "NYSE",
    price: 4250.32,
    change: 45.67,
    changePercent: 1.09,
    position: [0, 0, 0],
    lat: 40.7128,
    lng: -74.006,
  },
  {
    id: "10",
    company: "ASML Holding",
    symbol: "ASML",
    price: 678.45,
    change: -12.34,
    changePercent: -1.79,
    position: [0, 0, 0],
    lat: 41.9028,
    lng: 12.4964,
  },
  {
    id: "11",
    company: "LVMH",
    symbol: "MC",
    price: 756.2,
    change: 8.9,
    changePercent: 1.19,
    position: [0, 0, 0],
    lat: 43.6047,
    lng: 1.4442,
  },
  {
    id: "12",
    company: "SAP SE",
    symbol: "SAP",
    price: 134.78,
    change: -2.45,
    changePercent: -1.78,
    position: [0, 0, 0],
    lat: 48.7758,
    lng: 9.1829,
  },
  {
    id: "13",
    company: "Nestlé",
    symbol: "NESN",
    price: 108.54,
    change: 1.23,
    changePercent: 1.15,
    position: [0, 0, 0],
    lat: 46.2044,
    lng: 6.1432,
  },
  {
    id: "14",
    company: "Shell PLC",
    symbol: "SHEL",
    price: 28.45,
    change: 0.67,
    changePercent: 2.41,
    position: [0, 0, 0],
    lat: 51.5074,
    lng: -0.1278,
  },
  {
    id: "15",
    company: "AstraZeneca",
    symbol: "AZN",
    price: 67.89,
    change: -1.12,
    changePercent: -1.62,
    position: [0, 0, 0],
    lat: 52.2053,
    lng: 0.1218,
  },
  {
    id: "16",
    company: "Taiwan Semiconductor",
    symbol: "TSM",
    price: 98.76,
    change: 3.45,
    changePercent: 3.62,
    position: [0, 0, 0],
    lat: 24.7136,
    lng: 120.9675,
  },
  {
    id: "17",
    company: "Toyota Motor",
    symbol: "TM",
    price: 156.23,
    change: -2.78,
    changePercent: -1.75,
    position: [0, 0, 0],
    lat: 35.6762,
    lng: 139.6503,
  },
  {
    id: "18",
    company: "Samsung Electronics",
    symbol: "005930",
    price: 67.89,
    change: 1.45,
    changePercent: 2.18,
    position: [0, 0, 0],
    lat: 37.5665,
    lng: 126.978,
  },
  {
    id: "19",
    company: "Tencent Holdings",
    symbol: "TCEHY",
    price: 45.67,
    change: 2.34,
    changePercent: 5.4,
    position: [0, 0, 0],
    lat: 22.3193,
    lng: 114.1694,
  },
  {
    id: "20",
    company: "Alibaba Group",
    symbol: "BABA",
    price: 89.45,
    change: -3.21,
    changePercent: -3.46,
    position: [0, 0, 0],
    lat: 30.2741,
    lng: 120.1551,
  },
  {
    id: "21",
    company: "Reliance Industries",
    symbol: "RIL",
    price: 2456.78,
    change: 34.56,
    changePercent: 1.42,
    position: [0, 0, 0],
    lat: 19.076,
    lng: 72.8777,
  },
  {
    id: "22",
    company: "Tata Consultancy Services",
    symbol: "TCS",
    price: 3567.89,
    change: -45.67,
    changePercent: -1.26,
    position: [0, 0, 0],
    lat: 19.076,
    lng: 72.8777,
  },
  {
    id: "23",
    company: "BHP Group",
    symbol: "BHP",
    price: 45.67,
    change: 1.23,
    changePercent: 2.77,
    position: [0, 0, 0],
    lat: -33.8688,
    lng: 151.2093,
  },
  {
    id: "24",
    company: "Shopify Inc",
    symbol: "SHOP",
    price: 67.89,
    change: 2.45,
    changePercent: 3.74,
    position: [0, 0, 0],
    lat: 45.4215,
    lng: -75.6972,
  },
  {
    id: "25",
    company: "Royal Bank of Canada",
    symbol: "RY",
    price: 98.76,
    change: -1.34,
    changePercent: -1.34,
    position: [0, 0, 0],
    lat: 43.6532,
    lng: -79.3832,
  },
  {
    id: "26",
    company: "Vale S.A.",
    symbol: "VALE",
    price: 12.45,
    change: 0.78,
    changePercent: 6.69,
    position: [0, 0, 0],
    lat: -22.9068,
    lng: -43.1729,
  },
  {
    id: "27",
    company: "Petrobras",
    symbol: "PBR",
    price: 15.67,
    change: -0.45,
    changePercent: -2.79,
    position: [0, 0, 0],
    lat: -22.9068,
    lng: -43.1729,
  },
  {
    id: "28",
    company: "Gazprom",
    symbol: "GAZP",
    price: 234.56,
    change: 12.34,
    changePercent: 5.55,
    position: [0, 0, 0],
    lat: 55.7558,
    lng: 37.6176,
  },
  {
    id: "29",
    company: "Naspers",
    symbol: "NPN",
    price: 3456.78,
    change: -67.89,
    changePercent: -1.93,
    position: [0, 0, 0],
    lat: -33.9249,
    lng: 18.4241,
  },
  {
    id: "30",
    company: "Saudi Aramco",
    symbol: "2222",
    price: 8.45,
    change: 0.12,
    changePercent: 1.44,
    position: [0, 0, 0],
    lat: 24.7136,
    lng: 46.6753,
  },
  {
    id: "31",
    company: "Singapore Exchange",
    symbol: "SGX",
    price: 8.67,
    change: 0.23,
    changePercent: 2.72,
    position: [0, 0, 0],
    lat: 1.3521,
    lng: 103.8198,
  },
  {
    id: "32",
    company: "Bangkok Bank",
    symbol: "BBL",
    price: 156.78,
    change: -3.45,
    changePercent: -2.15,
    position: [0, 0, 0],
    lat: 13.7563,
    lng: 100.5018,
  },
  {
    id: "33",
    company: "Novo Nordisk",
    symbol: "NVO",
    price: 98.45,
    change: 2.67,
    changePercent: 2.79,
    position: [0, 0, 0],
    lat: 45.4642,
    lng: 9.19,
  },
  {
    id: "34",
    company: "Spotify",
    symbol: "SPOT",
    price: 145.67,
    change: -4.23,
    changePercent: -2.82,
    position: [0, 0, 0],
    lat: 50.1109,
    lng: 8.6821,
  },
  {
    id: "35",
    company: "Unilever",
    symbol: "UL",
    price: 56.78,
    change: 1.45,
    changePercent: 2.62,
    position: [0, 0, 0],
    lat: 52.3676,
    lng: 4.9041,
  },
];

interface CountryData {
  type: string;
  features: any[];
}

const GlobeComponent = () => {
  const [hoveredPoint, setHoveredPoint] = useState<StockPoint | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [countries, setCountries] = useState<CountryData>({
    type: "FeatureCollection",
    features: [],
  });
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const [isGlobeReady, setIsGlobeReady] = useState(false);

  // Load GeoJSON and setup controls
  useEffect(() => {
    fetch("/custom.geo.json")
      .then((res) => res.json())
      .then((data: CountryData) => {
        setCountries(data);
      })
      .catch((err) => console.error("Error fetching GeoJSON:", err));

    if (globeRef.current && isGlobeReady) {
      const controls = globeRef.current.controls();
      controls.autoRotate = true;
      controls.autoRotateSpeed = 1.2;
      controls.enableZoom = false;

      // Change globe material color
      const scene = globeRef.current.scene();
      if (scene) {
        scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            // Change the globe sphere material color
            if (child.material && child.geometry.type === "SphereGeometry") {
              const material = child.material as THREE.Material;
              if ('color' in material) {
                (material as any).color = new THREE.Color(0x000000);
              }
            }
          }
        });
      }

      // Use flat lighting for uniform globe visibility
      if (scene) {
        setTimeout(() => {
          // Remove ALL existing lights completely
          const lightsToRemove: THREE.Light[] = [];
          scene.traverse((child) => {
            if (child instanceof THREE.Light) {
              lightsToRemove.push(child);
            }
          });
          
          lightsToRemove.forEach((light) => {
            scene.remove(light);
          });

          // Add only uniform ambient light
          const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
          scene.add(ambientLight);
        }, 200);
      }
    }
  }, [isGlobeReady]);

  // Add custom atmosphere with shader
  useEffect(() => {
    if (!globeRef.current || !isGlobeReady) return;

    const timeout = setTimeout(() => {
      const scene = globeRef.current?.scene();
      if (!scene) return;

      // Define gradient colors
      const colorCyan = new THREE.Color(0x00ffff);
      const colorMagenta = new THREE.Color(0xffef9f);

      // Create shader material
      const atmosphereMaterial = new THREE.ShaderMaterial({
        vertexShader: atmosphereVertexShader,
        fragmentShader: atmosphereFragmentShader,
        uniforms: {
          uColor1: { value: colorCyan },
          uColor2: { value: colorMagenta },
        },
        transparent: true,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      // Create atmosphere geometry
      const GLOBE_RADIUS = 100;
      const atmosphereGeometry = new THREE.SphereGeometry(
        GLOBE_RADIUS * 1.12,
        64,
        64
      );

      // Create and add atmosphere mesh
      const atmosphereMesh = new THREE.Mesh(
        atmosphereGeometry,
        atmosphereMaterial
      );
      
      atmosphereMesh.name = "customAtmosphere";
      scene.add(atmosphereMesh);
    }, 100);

    return () => {
      clearTimeout(timeout);
    };
  }, [isGlobeReady]);



  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const pointsData = useMemo(() => stockData, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    setMousePosition({ x: event.clientX, y: event.clientY });
  };

  const tooltipStyle = useMemo(() => {
    const tooltipWidth = 320;
    const xOffset = 20;
    const yOffset = -20;
    const xPos =
      mousePosition.x + xOffset + tooltipWidth > windowSize.width
        ? mousePosition.x - tooltipWidth - xOffset
        : mousePosition.x + xOffset;

    return {
      left: `${xPos}px`,
      top: `${mousePosition.y + yOffset}px`,
      transform: "translateY(-100%)",
      pointerEvents: "none" as const,
    };
  }, [mousePosition, windowSize.width]);

return (
  <>
    <div
      className="relative w-full min-h-screen bg-black overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      <SparkleBackground />
      <div className="absolute inset-0 z-10">
        <Globe
          ref={globeRef}
          backgroundColor="rgba(0,0,0,0)"
          atmosphereColor="rgba(0,0,0,0)"
          atmosphereAltitude={0}
          onGlobeReady={() => setIsGlobeReady(true)}
          hexPolygonsData={countries.features}
          hexPolygonResolution={3}
          hexPolygonMargin={0.4}
          hexPolygonColor={() => "rgba(255,255,255,.9)"}
          pointsData={pointsData}
          pointLat="lat"
          pointLng="lng"
          pointColor={() => "#60D6F0"}
          pointAltitude={0.02}
          pointRadius={0.7}
          onPointHover={(point) => {
            setHoveredPoint(point as StockPoint | null);
            if (globeRef.current) {
              globeRef.current.controls().autoRotate = !point;
            }
          }}
        />
      </div>

      {hoveredPoint && (
        <div
          className="absolute z-20 bg-gray-900/95 backdrop-blur-sm border border-gray-700 rounded-lg p-4 text-white shadow-2xl max-w-sm"
          style={tooltipStyle}
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-blue-400">
                {hoveredPoint.symbol}
              </h3>
              <span className="text-sm text-gray-400">
                {hoveredPoint.company}
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Price:</span>
                <span className="text-xl font-semibold">
                  ${hoveredPoint.price.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-300">Change:</span>
                <span
                  className={`font-semibold ${
                    hoveredPoint.change >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {hoveredPoint.change >= 0 ? "+" : ""}
                  {hoveredPoint.change.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-gray-300">Change %:</span>
                <span
                  className={`font-semibold ${
                    hoveredPoint.changePercent >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {hoveredPoint.changePercent >= 0 ? "+" : ""}
                  {hoveredPoint.changePercent.toFixed(2)}%
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-700">
              <div className="text-xs text-gray-400">
                Location: {hoveredPoint.lat.toFixed(2)}°N,{" "}
                {hoveredPoint.lng.toFixed(2)}°W
              </div>
            </div>
          </div>
        </div>
      )}
    </div>

    

    {/* Additional content after hero section */}
    {/* <div className="bg-black  flex justify-center  items-center min-h-screen pb-8">
      <div className="h-[100vh]  p-4 md:p-8 rounded-3xl text-center w-full max-w-7xl transition-all duration-500">
        <video
          src="/assets/investor/Animation].mov"
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full rounded-3xl"
        />
      </div>
    </div> */}

    {/* ✅ Fixed Video Section */}
    
  </>
);

};

export default GlobeComponent;