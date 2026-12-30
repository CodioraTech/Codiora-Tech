import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

/**
 * Lightweight, restrained 3D geometric architecture object using the existing
 * Three.js / React Three Fiber stack. Mounted lazily on desktop only.
 */
function SculpturalCore() {
    const outerRef = useRef(null);
    const innerRef = useRef(null);
    const ringRef = useRef(null);

    useFrame((state, delta) => {
        const dt = Math.min(delta, 0.05);
        if (outerRef.current) {
            outerRef.current.rotation.y += dt * 0.22;
            outerRef.current.rotation.x += dt * 0.09;
        }
        if (innerRef.current) {
            innerRef.current.rotation.y -= dt * 0.35;
            innerRef.current.rotation.z += dt * 0.14;
        }
        if (ringRef.current) {
            ringRef.current.rotation.z += dt * 0.12;
            ringRef.current.rotation.x = Math.PI / 2.6 + Math.sin(state.clock.elapsedTime * 0.4) * 0.12;
        }
    });

    return (
        <group>
            {/* Outer geodesic wireframe */}
            <mesh ref={outerRef}>
                <icosahedronGeometry args={[1.65, 1]} />
                <meshStandardMaterial
                    color="#B8E986"
                    wireframe
                    transparent
                    opacity={0.45}
                />
            </mesh>

            {/* Inner solid matte sculptural core */}
            <mesh ref={innerRef}>
                <octahedronGeometry args={[0.92, 0]} />
                <meshStandardMaterial
                    color="#2D4135"
                    metalness={0.35}
                    roughness={0.35}
                />
            </mesh>

            {/* Subtle orbital ring */}
            <mesh ref={ringRef}>
                <torusGeometry args={[2.15, 0.015, 12, 80]} />
                <meshBasicMaterial color="#DCE5DC" transparent opacity={0.45} />
            </mesh>
        </group>
    );
}

export default function HeroCanvas3D() {
    return (
        <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 5.2], fov: 40 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
            style={{ width: '100%', height: '100%', pointerEvents: 'none' }}
        >
            <ambientLight intensity={0.9} />
            <directionalLight position={[4, 5, 4]} intensity={1.4} color="#EBF9DC" />
            <directionalLight position={[-4, -3, 2]} intensity={0.6} color="#8BA693" />
            <SculpturalCore />
        </Canvas>
    );
}
