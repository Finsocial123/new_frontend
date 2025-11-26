"use client";
import { useEffect, useCallback, useRef } from "react";

// The original code uses a Stats.js library. For a clean conversion,
// we'll omit the external dependency 'Stats' and its usage.

// --- Type Definitions ---

type Color = {
  r: number;
  g: number;
  b: number;
  a?: number; // Added optional 'a' for cube color
};

type Vector3 = {
  x: number;
  y: number;
  z: number;
};

type Point3D = Vector3 & {
  ox: number; // Original x offset from cube center
  oy: number; // Original y offset from cube center
  oz: number; // Original z offset from cube center
  x2d: number;
  y2d: number;
};

type Cube = Vector3 & {
  type: "cube";
  w: number;
  h: number;
  d: number;
  color: Color;
  x2d: number;
  y2d: number;
  ox: number; // Original x position
  oy: number; // Original y position
  distance: number;
  distanceTotal: number;
  rotationX: number;
  rotationY: number;
  rotationXSpeed: number;
  rotationYSpeed: number;
  rotationXDir: number;
  rotationYDir: number;
  points: Point3D[];
  faces: Point3D[][];
};

type Light = Vector3 & {
  type: "light";
  radius: number;
};

type SceneObject = Cube | Light;

// --- Utility Functions ---

const MATHPI180 = Math.PI / 180;
const MATHPI2 = Math.PI * 2;

const getRGBA = (r: number, g: number, b: number, a: number): string => {
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

const addPoint = (
  x: number,
  y: number,
  z: number,
  ox: number,
  oy: number,
  oz: number
): Point3D => {
  return {
    x,
    y,
    z,
    ox,
    oy,
    oz,
    x2d: 0,
    y2d: 0,
  };
};

const addCube = (
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  c: Color,
  fov: number,
  cubeDistance: number
): Cube => {
  const w05 = w * 0.5;
  const h05 = h * 0.5;
  const d05 = d * 0.5;

  const cube: Cube = {
    type: "cube",
    x,
    y,
    z,
    w,
    h,
    d,
    color: c,
    x2d: 0,
    y2d: 0,
    ox: x,
    oy: y,
    distance: 0, // Will be calculated on initialization
    distanceTotal: Math.round(cubeDistance + fov - w),
    rotationX: 0,
    rotationY: 0,
    rotationXSpeed: Math.random() + 0.25,
    rotationYSpeed: Math.random() + 0.25,
    rotationXDir: Math.random() < 0.5 ? -1 : 1,
    rotationYDir: Math.random() < 0.5 ? -1 : 1,

    topLeftFront: addPoint(x, y, z, w05 * -1, h05 * -1, d05 * -1),
    topRightFront: addPoint(x, y, z, w05 * 1, h05 * -1, d05 * -1),
    bottomRightFront: addPoint(x, y, z, w05 * 1, h05 * 1, d05 * -1),
    bottomLeftFront: addPoint(x, y, z, w05 * -1, h05 * 1, d05 * -1),
    topLeftBack: addPoint(x, y, z, w05 * -1, h05 * -1, d05 * 1),
    topRightBack: addPoint(x, y, z, w05 * 1, h05 * -1, d05 * 1),
    bottomRightBack: addPoint(x, y, z, w05 * 1, h05 * 1, d05 * 1),
    bottomLeftBack: addPoint(x, y, z, w05 * -1, h05 * 1, d05 * 1),
  } as unknown as Cube; // Temporary type assertion to work around circular dependency for points

  cube.points = [
    cube.topLeftFront,
    cube.topRightFront,
    cube.bottomRightFront,
    cube.bottomLeftFront,
    cube.topLeftBack,
    cube.topRightBack,
    cube.bottomRightBack,
    cube.bottomLeftBack,
  ];

  cube.faces = [
    [
      cube.topRightFront,
      cube.topLeftFront,
      cube.bottomLeftFront,
      cube.bottomRightFront,
    ], // front
    [
      cube.topLeftFront,
      cube.topLeftBack,
      cube.bottomLeftBack,
      cube.bottomLeftFront,
    ], // left
    [
      cube.topRightFront,
      cube.topRightBack,
      cube.topLeftBack,
      cube.topLeftFront,
    ], // top
    [
      cube.bottomRightFront,
      cube.bottomRightBack,
      cube.topRightBack,
      cube.topRightFront,
    ], //right
    [
      cube.bottomLeftFront,
      cube.bottomLeftBack,
      cube.bottomRightBack,
      cube.bottomRightFront,
    ], // bottom
    [
      cube.topLeftBack,
      cube.topRightBack,
      cube.bottomRightBack,
      cube.bottomLeftBack,
    ], // back
  ];

  return cube;
};

import React from "react";

const Background = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const contentContainerRef = useRef<HTMLDivElement>(null);

  // --- State & Constants ---
  const fov = 500;
  const cubeHolderCount = 200;
  const cubeDistance = 8000;
  const cubeSpeedMin = 10;
  const cubeRotationSpeedMin = 0.25;
  const cubeSpeedMax = 120;
  const cubeRotationSpeedMax = cubeRotationSpeedMin * 4;
  const backgroundColor: Color = { r: 0, g: 0, b: 0 };
  const lightRotationSpeed = -2.0;
  const rotationSpeed = -1.0;
  const lightBrightness = 1;

  // Use useRef for mutable values that shouldn't trigger re-renders
  const centerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const pointerPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const pointerDownButtonRef = useRef<number>(-1); // -1: none, 0: left, 1: middle, 2: right
  const pointerActiveRef = useRef<boolean>(false);
  const cubeRotationRef = useRef<number>(0);

  const cubeSpeedRef = useRef<number>(cubeSpeedMin);
  const cubeRotationSpeedRef = useRef<number>(cubeRotationSpeedMin);

  const lightVectorRef = useRef<Vector3>({ x: 0, y: 0, z: -fov * 0.5 });
  const lightRotationSpeedFactorRef = useRef<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const cameraVectorRef = useRef<Vector3>({ x: 0, y: 0, z: -fov });

  const sceneObjectsRef = useRef<SceneObject[]>([]);

  const cubeColors: Color[] = [
    { r: 10, g: 20, b: 40 }, // Deep navy
    { r: 18, g: 35, b: 85 }, // Midnight blue
    { r: 30, g: 60, b: 130 }, // Rich dark blue
    { r: 45, g: 90, b: 170 }, // Main medium blue
    { r: 80, g: 130, b: 200 }, // Soft bright blue

    { r: 5, g: 5, b: 10 }, // Almost black (cool tone)
    { r: 20, g: 20, b: 35 }, // Charcoal blue dark
    { r: 35, g: 45, b: 70 }, // Bluish slate
    { r: 65, g: 85, b: 120 }, // Muted steel blue

    { r: 100, g: 140, b: 200 }, // Calm baby-blue shade
    { r: 135, g: 170, b: 230 }, // Light highlight blue
    { r: 175, g: 205, b: 255 }, // Pastel ice-blue glow
    { r: 220, g: 235, b: 255 }, // Very light frost highlight
  ];

  // --- Handlers ---

  const getCursorPosition = useCallback(
    (
      canvas: HTMLCanvasElement,
      event: PointerEvent | TouchEvent
    ): { x: number; y: number } => {
      const rect = canvas.getBoundingClientRect();
      let clientX = 0;
      let clientY = 0;

      if ("touches" in event) {
        clientX = event.touches[0].clientX;
        clientY = event.touches[0].clientY;
      } else {
        clientX = event.clientX;
        clientY = event.clientY;
      }

      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    },
    []
  );

  const cursorMoveHandler = useCallback(
    (event: PointerEvent | TouchEvent) => {
      const canvas = canvasRef.current;
      if (canvas) {
        pointerPosRef.current = getCursorPosition(canvas, event);
      }
    },
    [getCursorPosition]
  );

  const cursorDownHandler = useCallback((event: PointerEvent) => {
    pointerDownButtonRef.current = event.button;
  }, []);

  const cursorUpHandler = useCallback(() => {
    pointerDownButtonRef.current = -1;
  }, []);

  const cursorEnterHandler = useCallback(() => {
    pointerActiveRef.current = true;
  }, []);

  const cursorLeaveHandler = useCallback(() => {
    pointerActiveRef.current = false;
    pointerDownButtonRef.current = -1;
  }, []);

  // --- Scene Setup ---

  const addLight = useCallback(() => {
    const light: Light = {
      type: "light",
      x: lightVectorRef.current.x,
      y: lightVectorRef.current.y,
      z: lightVectorRef.current.z,
      radius: 100,
    };
    sceneObjectsRef.current.push(light);
  }, []);

  const addCubes = useCallback(() => {
    sceneObjectsRef.current = sceneObjectsRef.current.filter(
      (obj) => obj.type === "light"
    );

    for (let i = 0; i < cubeHolderCount; i++) {
      const radiusX = Math.random() * 2200 + 400;
      const radiusY = Math.random() * 2200 + 400;

      const numOfItems = Math.ceil(Math.random() * cubeHolderCount);

      const x = radiusX * Math.cos(i * (MATHPI2 / numOfItems));
      const y = radiusY * Math.sin(i * (MATHPI2 / numOfItems));
      const z = Math.round(Math.random() * cubeDistance);

      const cubeRadius = Math.round(Math.random() * 125 + 75);
      const cubeColor =
        cubeColors[Math.floor(Math.random() * cubeColors.length)];

      const cube = addCube(
        x,
        y,
        z,
        cubeRadius,
        cubeRadius,
        cubeRadius,
        { ...cubeColor, a: 255 },
        fov,
        cubeDistance
      );

      cube.distance = cubeDistance - z;

      sceneObjectsRef.current.push(cube);
    }
  }, [cubeColors]);

  const restart = useCallback(
    (w: number, h: number) => {
      const center = centerRef.current;
      center.x = w * 0.5;
      center.y = h * 0.5;

      lightRotationSpeedFactorRef.current.x = lightRotationSpeed / center.x;
      lightRotationSpeedFactorRef.current.y = lightRotationSpeed / center.y;

      addCubes();
      addLight();
    },
    [addCubes, addLight]
  );

  // --- Drawing / Animation Loop ---

  const draw = useCallback(
    (context: CanvasRenderingContext2D, w: number, h: number) => {
      const center = centerRef.current;
      const pointerPos = pointerPosRef.current;
      const pointerDownButton = pointerDownButtonRef.current;
      const pointerActive = pointerActiveRef.current;

      let cubeSpeed = cubeSpeedRef.current;
      let cubeRotationSpeed = cubeRotationSpeedRef.current;
      let cubeRotation = cubeRotationRef.current;

      // --- Update Speed and Center based on Pointer ---

      if (pointerActive === true && pointerDownButton !== 1) {
        if (pointerDownButton !== 2) {
          // Left click/touch: Increase speed
          cubeSpeed = Math.min(cubeSpeed + 1, cubeSpeedMax);
          cubeRotationSpeed = Math.min(
            cubeRotationSpeed + 0.005,
            cubeRotationSpeedMax
          );
          center.x += (pointerPos.x - center.x) * 0.015;
          center.y += (pointerPos.y - center.y) * 0.015;
        } else {
          // Right click: Decrease speed
          cubeSpeed = Math.max(cubeSpeed - 1, 0);
          cubeRotationSpeed = Math.max(cubeRotationSpeed - 0.01, 0);
          center.x += (w * 0.5 - center.x) * 0.025;
          center.y += (h * 0.5 - center.y) * 0.025;
        }
      } else {
        // No active pointer: Decay speed
        cubeSpeed = Math.max(cubeSpeed - 0.5, cubeSpeedMin);
        cubeRotationSpeed = Math.max(
          cubeRotationSpeed - 0.0025,
          cubeRotationSpeedMin
        );
        center.x += (w * 0.5 - center.x) * 0.015;
        center.y += (h * 0.5 - center.y) * 0.015;
      }

      // --- Update Rotation ---
      if (pointerDownButton === 0) {
        cubeRotation += cubeRotationSpeed;
      } else {
        cubeRotation -= cubeRotationSpeed;
      }

      cubeSpeedRef.current = cubeSpeed;
      cubeRotationSpeedRef.current = cubeRotationSpeed;
      cubeRotationRef.current = cubeRotation;

      // --- Sort by Z (Painter's Algorithm) ---
      sceneObjectsRef.current.sort((a, b) => b.z - a.z);

      // --- Object Loop ---
      for (const sceneObject of sceneObjectsRef.current) {
        let scale = 0;

        if (sceneObject.type === "cube") {
          const cube = sceneObject as Cube;

          // 1. Update Z position
          if (pointerDownButton === 0) {
            cube.z += cubeSpeed;
            cube.distance -= cubeSpeed;
            if (cube.z > cubeDistance) {
              cube.z = -fov + cube.w;
              cube.distance = cubeDistance;
            }
          } else {
            cube.z -= cubeSpeed;
            cube.distance += cubeSpeed;
            if (cube.z < -fov + cube.w) {
              cube.z = cubeDistance;
              cube.distance = 0;
            }
          }

          const distancePercent = cube.distance / cube.distanceTotal;

          if (distancePercent > 0) {
            // 2. Rotate cube around axis (tunnel effect)
            const radians = MATHPI180 * cubeRotation;
            const cos = Math.cos(radians);
            const sin = Math.sin(radians);
            cube.x = cos * cube.ox + sin * cube.oy;
            cube.y = cos * cube.oy - sin * cube.ox;

            // 3. Update local cube rotation
            if (pointerDownButton === 0) {
              cube.rotationX -= cube.rotationXSpeed * cube.rotationXDir;
              cube.rotationY -= cube.rotationYSpeed * cube.rotationYDir;
            } else if (pointerDownButton !== 2) {
              cube.rotationX += cube.rotationXSpeed * cube.rotationXDir;
              cube.rotationY += cube.rotationYSpeed * cube.rotationYDir;
            }

            const ax = cube.rotationX * MATHPI180;
            const ay = cube.rotationY * MATHPI180;
            const sinX = Math.sin(ax);
            const cosX = Math.cos(ax);
            const sinY = Math.sin(ay);
            const cosY = Math.cos(ay);

            // 4. Transform points and Project to 2D
            for (const point of cube.points) {
              const px = point.ox;
              const py = point.oy;
              const pz = point.oz;

              // Rotation math
              const rx = px;
              const rz = py * sinY + pz * cosY;
              const normalx = rx * cosX + rz * sinX;
              const normaly = py * cosY + pz * -sinY;
              const normalz = rx * -sinX + rz * cosX;

              point.x = normalx + cube.x;
              point.y = normaly + cube.y;
              point.z = normalz + cube.z;

              // Perspective projection
              scale = fov / (fov + point.z);
              point.x2d = point.x * scale + center.x;
              point.y2d = point.y * scale + center.y;
            }

            // 5. Draw faces
            for (const face of cube.faces) {
              const p0 = face[0];
              const p1 = face[1];
              const p2 = face[2];
              const p3 = face[3];

              // Face Center
              const centerX = (p0.x + p1.x + p2.x + p3.x) / 4;
              const centerY = (p0.y + p1.y + p2.y + p3.y) / 4;
              const centerZ = (p0.z + p1.z + p2.z + p3.z) / 4;

              // Face Normal Vector (from cube center to face center)
              const nVX = centerX - cube.x;
              const nVY = centerY - cube.y;
              const nVZ = centerZ - cube.z;
              const magnitude = Math.sqrt(nVX * nVX + nVY * nVY + nVZ * nVZ);
              const normalX = nVX / magnitude;
              const normalY = nVY / magnitude;
              const normalZ = nVZ / magnitude;

              // View Vector for backface culling
              const viewVectorX = centerX - cameraVectorRef.current.x;
              const viewVectorY = centerY - cameraVectorRef.current.y;
              const viewVectorZ = centerZ - cameraVectorRef.current.z;
              const viewMagnitude = Math.sqrt(
                viewVectorX * viewVectorX +
                  viewVectorY * viewVectorY +
                  viewVectorZ * viewVectorZ
              );
              const normalizedViewVectorX = viewVectorX / viewMagnitude;
              const normalizedViewVectorY = viewVectorY / viewMagnitude;
              const normalizedViewVectorZ = viewVectorZ / viewMagnitude;

              const dotProductView =
                normalX * normalizedViewVectorX +
                normalY * normalizedViewVectorY +
                normalZ * normalizedViewVectorZ;

              // Backface Culling: Only draw if the face normal is facing the camera
              if (dotProductView < 0) {
                // Calculate color with light source
                const lightVector = lightVectorRef.current;
                const dotProductLight =
                  normalX * lightVector.x +
                  normalY * lightVector.y +
                  normalZ * lightVector.z;
                const normalMagnitude = 1; // Already normalized
                const lightMagnitude = Math.sqrt(
                  lightVector.x * lightVector.x +
                    lightVector.y * lightVector.y +
                    lightVector.z * lightVector.z
                );

                // Lambertian-like lighting factor
                const lightFactor =
                  (Math.acos(
                    dotProductLight / (normalMagnitude * lightMagnitude)
                  ) /
                    Math.PI) *
                  lightBrightness;

                let colorValueR = Math.abs(
                  cube.color.r - Math.floor(cube.color.r * lightFactor)
                );
                let colorValueG = Math.abs(
                  cube.color.g - Math.floor(cube.color.g * lightFactor)
                );
                let colorValueB = Math.abs(
                  cube.color.b - Math.floor(cube.color.b * lightFactor)
                );

                // Fog/Distance Fading
                colorValueR = Math.floor(
                  backgroundColor.r * (1 - distancePercent) +
                    colorValueR * distancePercent
                );
                colorValueG = Math.floor(
                  backgroundColor.g * (1 - distancePercent) +
                    colorValueG * distancePercent
                );
                colorValueB = Math.floor(
                  backgroundColor.b * (1 - distancePercent) +
                    colorValueB * distancePercent
                );

                // Draw face
                context.beginPath();
                context.moveTo(p0.x2d, p0.y2d);
                context.lineTo(p1.x2d, p1.y2d);
                context.lineTo(p2.x2d, p2.y2d);
                context.lineTo(p3.x2d, p3.y2d);
                context.closePath();

                context.fillStyle = getRGBA(
                  colorValueR,
                  colorValueG,
                  colorValueB,
                  1.0
                );
                context.fill();
              }
            }
          }
        } else if (sceneObject.type === "light") {
          const light = sceneObject as Light;

          // Only update light position if right-click is held
          if (pointerDownButton === 2) {
            const lightRotationSpeedFactor =
              lightRotationSpeedFactorRef.current;

            // Calculate rotation angles based on pointer position
            const fx =
              lightRotationSpeedFactor.x * pointerPos.x - lightRotationSpeed;
            const fy =
              lightRotationSpeed - lightRotationSpeedFactor.y * pointerPos.y;

            const ax = fx * MATHPI180;
            const ay = fy * MATHPI180;

            const sinX = Math.sin(ax);
            const cosX = Math.cos(ax);
            const sinY = Math.sin(ay);
            const cosY = Math.cos(ay);

            // Apply rotation to light vector (simplified 3D rotation)
            const rx = light.x;
            const rz = light.y * sinY + light.z * cosY;

            light.x = rx * cosX + rz * sinX;
            light.y = light.y * cosY + light.z * -sinY;
            light.z = rx * -sinX + rz * cosX;

            // Update global light vector
            lightVectorRef.current.x = light.x;
            lightVectorRef.current.y = light.y;
            lightVectorRef.current.z = light.z;

            // Draw light as a radial gradient (for visualization)
            scale = fov / (fov + light.z);
            const lightX2d = light.x * scale + w / 2;
            const lightY2d = light.y * scale + h / 2;
            const lightRadius = light.radius * scale;
            const lightRadius05 = lightRadius * 0.5;

            const gradient = context.createRadialGradient(
              lightX2d,
              lightY2d,
              lightRadius05 * 0.25,
              lightX2d,
              lightY2d,
              lightRadius05
            );

            gradient.addColorStop(0.0, getRGBA(255, 255, 255, 1.0));
            gradient.addColorStop(1.0, getRGBA(255, 255, 255, 0.0));

            context.fillStyle = gradient;
            context.fillRect(
              lightX2d - lightRadius05,
              lightY2d - lightRadius05,
              lightRadius,
              lightRadius
            );
          }
        }
      }
    },
    []
  );

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", {
      willReadFrequently: true,
      alpha: false,
    });
    if (!context) return;

    const w = canvas.width;
    const h = canvas.height;

    if (pointerDownButtonRef.current !== 1) {
      // Skip clearing on middle click
      context.fillStyle = getRGBA(
        backgroundColor.r,
        backgroundColor.g,
        backgroundColor.b,
        1.0
      );
      context.fillRect(0, 0, w, h);
    }

    draw(context, w, h);

    animationFrameRef.current = window.requestAnimationFrame(render);
  }, [draw, backgroundColor]);

  // --- useEffect for Initialization and Cleanup ---

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // 1. Setup Canvas and Resize Observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        canvas.width = width;
        canvas.height = height;
        restart(width, height);
      }
    });

    // 2. Initial setup
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    restart(w, h);

    // 3. Start Animation
    animationFrameRef.current = window.requestAnimationFrame(render);

    // 4. Attach Listeners
    resizeObserver.observe(canvas.parentElement!);
    canvas.addEventListener("pointermove", cursorMoveHandler);
    canvas.addEventListener("pointerdown", cursorDownHandler);
    canvas.addEventListener("pointerup", cursorUpHandler);
    canvas.addEventListener("pointerenter", cursorEnterHandler);
    canvas.addEventListener("pointerleave", cursorLeaveHandler);
    canvas.oncontextmenu = (event) => event.preventDefault(); // Prevent right-click context menu

    // 5. Cleanup
    return () => {
      if (animationFrameRef.current) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
      resizeObserver.unobserve(canvas.parentElement!);
      canvas.removeEventListener("pointermove", cursorMoveHandler);
      canvas.removeEventListener("pointerdown", cursorDownHandler);
      canvas.removeEventListener("pointerup", cursorUpHandler);
      canvas.removeEventListener("pointerenter", cursorEnterHandler);
      canvas.removeEventListener("pointerleave", cursorLeaveHandler);
      canvas.oncontextmenu = null;
    };
  }, [
    render,
    restart,
    cursorMoveHandler,
    cursorDownHandler,
    cursorUpHandler,
    cursorEnterHandler,
    cursorLeaveHandler,
  ]);

  return (
    <canvas
      ref={canvasRef}
      //   className="pointer-events-auto block fixed w-full h-full top-0 left-0 touch-none"
      className="w-full h-full"
    />
  );
};

export default Background;
