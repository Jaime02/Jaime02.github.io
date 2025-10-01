import { Suspense, useCallback, useMemo, useRef, useState, useTransition, useEffect } from "react";
import { Canvas, useLoader } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { TextureLoader, CubeTextureLoader, Vector3, CubeTexture, MeshStandardMaterial } from "three";
import { ErrorBoundary } from "react-error-boundary";
import { CameraMovementState, CameraState, ControlledCamera } from "@/components/three/ControlledCamera";
import { useSpring } from "@react-spring/web";
import { useTranslationsFromUrl } from "@/i18n/translations";
import IconPrevious from "@/img/IconPrevious";
import IconNext from "@/img/IconNext";
import { Button } from "@/components/ui/button";

class Part {
  model: any;
  material: Material;
  object: any;
  geometry: any;

  constructor(model: any, material: Material) {
    this.model = model;
    this.material = material;
    const { nodes } = model;
    // Find the first mesh in the GLTF model dynamically
    const firstMesh = Object.values(nodes).find((node) => (node as any).isMesh) as any;
    if (!firstMesh) {
      console.error("No mesh found in GLTF model: ", Object.values(nodes));
    }
    this.object = firstMesh;
    this.geometry = firstMesh.geometry;
  }
}

class Material {
  name: string;
  meshStandardMaterial: any;

  constructor(name: string, meshStandardMaterial: any) {
    this.name = name;
    this.meshStandardMaterial = meshStandardMaterial;
  }

  static Steel(background: BackgroundCube) {
    const [roughness] = useLoader(TextureLoader, ["/materials/steel/roughness.png"]);
    return new Material(
      "Steel",
      new MeshStandardMaterial({
        color: "#ffffff",
        opacity: 1,
        transparent: true,
        metalness: 1,
        roughness: 0.7,
        roughnessMap: roughness,
        envMapIntensity: 0.4,
        envMap: background.cubeTexture,
      }),
    );
  }

  static Aluminium(background: BackgroundCube) {
    const [roughness] = useLoader(TextureLoader, ["/materials/steel/roughness.png"]);
    return new Material(
      "Aluminium",
      new MeshStandardMaterial({
        color: "#ffffff",
        opacity: 1,
        transparent: true,
        metalness: 1,
        roughness: 0.9,
        roughnessMap: roughness,
        envMapIntensity: 0.4,
        envMap: background.cubeTexture,
      }),
    );
  }
}

class BackgroundCube {
  cubeTexture: CubeTexture;

  constructor(urls: string[]) {
    this.cubeTexture = new CubeTextureLoader().load(urls);
  }

  static Estudio() {
    const path = "/blender/background/";
    const format = ".png";
    let urls = [path + "px" + format, path + "nx" + format, path + "py" + format, path + "ny" + format, path + "pz" + format, path + "nz" + format];
    return new BackgroundCube(urls);
  }
}

function FadeableModel({ visible, part, renderOrder }: { visible: boolean; part: Part; renderOrder: number }) {
  const materialRef = useRef<MeshStandardMaterial>(null);

  const [{ opacity }] = useSpring(
    () => ({
      from: { opacity: 0 },
      to: { opacity: visible ? 1 : 0 },
      config: { duration: 500 },
      onChange: ({ value }) => {
        if (materialRef.current) {
          materialRef.current.opacity = value.opacity;
        }
      },
    }),
    [visible],
  );

  return (
    <mesh geometry={part.geometry} scale={1} renderOrder={renderOrder} visible={visible}>
      <meshStandardMaterial ref={materialRef} {...part.material.meshStandardMaterial} transparent opacity={visible ? opacity : 0} />
    </mesh>
  );
}

function Scene({ children, isHovered }: { children: React.ReactNode; isHovered: boolean }) {
  const lightPositions = [
    new Vector3(5, 5, -5),
    new Vector3(5, 5, -5),
    new Vector3(5, 5, 5),
    new Vector3(5, -5, -5),
    new Vector3(5, -5, 5),
    new Vector3(-5, 5, -5),
    new Vector3(-5, 5, 5),
    new Vector3(-5, -5, -5),
  ];

  const cameraState = new CameraState({
    movementState: isHovered ? CameraMovementState.Draggable : CameraMovementState.Orbiting,
    orbitingRadius: 4,
    animated: true,
    minDistance: 4,
    maxDistance: 8,
  });
  return (
    <>
      {Array.from({ length: lightPositions.length }, (_, i) => (
        <spotLight key={i} color={"#ffffff"} intensity={150} position={lightPositions[i]} />
      ))}
      {children}
      <ControlledCamera state={cameraState} />
    </>
  );
}

function SuspenseFallback() {
  // TODO
  return <p className="grow">Loading...</p>;
}

function CanvasFallback() {
  // TODO add fallback images
  return <p className="grow">No WebGL supported</p>;
}

export default function PartExpositor() {
  const t = useTranslationsFromUrl(new URL(window.location.href));
  let background = BackgroundCube.Estudio();

  console.log("Loading parts...");
  const p1 = useGLTF("/blender/PiezaGrupilla/PiezaGrupilla.glb");
  console.log("P1 check");
  const p2 = useGLTF("/blender/Simetrica/Simetrica.glb");
  console.log("P2 check");
  let parts = [
    new Part(p1, Material.Steel(background)),
    new Part(p2, Material.Aluminium(background)),
  ];

  let [currentPartIndex, setCurrentPartIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [delayedHover, setDelayedHover] = useState(false);
  const hoverTimeoutRef = useRef<NodeJS.Timeout>(null);

  useEffect(() => {
    if (isHovered) {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
      setDelayedHover(true);
    } else {
      hoverTimeoutRef.current = setTimeout(() => {
        setDelayedHover(false);
      }, 3000);
    }

    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, [isHovered]);

  const [isPending, startTransition] = useTransition();

  const currentPart = useMemo(() => parts[currentPartIndex], [parts, currentPartIndex]);
  const requestChangeModel = useCallback(
    (direction: number) => {
      if (!isPending) {
        startTransition(() => {
          setCurrentPartIndex((prev) => (prev + direction + parts.length) % parts.length);
        });
      }
    },
    [parts, isPending],
  );

  return (
    <div className="grid rounded-lg bg-gray-100 dark:bg-slate-800 p-4 justify-center gap-x-4 gap-y-2">
      <Suspense fallback={<SuspenseFallback />}>
        <div className="grid place-items-center row-2 lg:row-span-3 sm:h-[min(60vh,60vw)] min-w-0 max-sm:w-full aspect-square max-w-full rounded-lg overflow-clip">
          <Button onClick={() => requestChangeModel(1)} variant="secondary" size="icon" className="row-[1] col-[1] z-1 self-center justify-self-start ml-2">
            <IconPrevious extraClasses="w-full h-full" />
          </Button>
          <div className="row-[1] col-[1] min-w-0 min-h-0 max-w-full max-h-full select-none self-stretch justify-self-stretch">
            <ErrorBoundary fallback={<CanvasFallback />}>
              <Canvas className="object-contain" fallback={<CanvasFallback />} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
                <Scene isHovered={delayedHover}>
                  {parts.map((part, id) => (
                    <FadeableModel key={id} part={part} visible={currentPartIndex === id} renderOrder={currentPartIndex === id ? 1 : 0} />
                  ))}
                </Scene>
              </Canvas>
            </ErrorBoundary>
          </div>
          <Button onClick={() => requestChangeModel(-1)} variant="secondary" size="icon" className="row-[1] col-[1] z-1 self-center justify-self-end mr-2">
            <IconNext extraClasses="w-full h-full" />
          </Button>
          <div className="row-[1] col-[1] w-full h-full bg-radial from-blue from-40% to-darkblue"></div>
        </div>
      </Suspense>
      <h1 className="py-2 lg:col-2 text-center">{t("index", "ourProducts")}</h1>
      <p className="lg:col-2 row-3 lg:row-2 w-full sm:max-w-[450px] text-pretty">{t("index", "ourProductsDescription")}</p>
    </div>
  );
}
