import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';

function calcPosFromLatLonRad(lat, lon, radius) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);

    const x = -(radius * Math.sin(phi) * Math.cos(theta));
    const z = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);

    return [x, y, z];
}

function OfficeMarker({ lat, lon, radius }) {
    const position = useMemo(() => calcPosFromLatLonRad(lat, lon, radius), [lat, lon, radius]);

    return (
        <group position={position}>
            <Html>
                <div style={{ transform: 'translate(-50%, -100%)', pointerEvents: 'none' }}>
                    <div className="w-3.5 h-3.5 rounded-full bg-[#B8E986] border-2 border-[#17221B] shadow-md" />
                </div>
            </Html>
        </group>
    );
}

function Earth() {
    const cloudsRef = useRef();

    const [colorMap, normalMap, specularMap, cloudsMap] = useLoader(THREE.TextureLoader, [
        '/images/textures/earth_atmos_2048.jpg',
        '/images/textures/earth_normal_2048.jpg',
        '/images/textures/earth_specular_2048.jpg',
        '/images/textures/earth_clouds_1024.png',
    ]);

    useFrame(({ clock }) => {
        if (cloudsRef.current) {
            cloudsRef.current.rotation.y = clock.getElapsedTime() / 24;
        }
    });

    return (
        <group>
            <mesh scale={[2.35, 2.35, 2.35]} rotation={[0.2, 3.8, 0]}>
                <sphereGeometry args={[1, 48, 48]} />
                <meshPhongMaterial
                    map={colorMap}
                    normalMap={normalMap}
                    specularMap={specularMap}
                    specular={new THREE.Color('grey')}
                    shininess={8}
                />
                <OfficeMarker lat={23.8103} lon={90.4125} radius={1.01} />
            </mesh>

            <mesh ref={cloudsRef} scale={[2.38, 2.38, 2.38]}>
                <sphereGeometry args={[1, 48, 48]} />
                <meshStandardMaterial
                    map={cloudsMap}
                    transparent
                    opacity={0.7}
                    side={THREE.DoubleSide}
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </mesh>

            <mesh scale={[2.52, 2.52, 2.52]}>
                <sphereGeometry args={[1, 48, 48]} />
                <meshBasicMaterial
                    color="#B8E986"
                    transparent
                    opacity={0.08}
                    side={THREE.BackSide}
                />
            </mesh>
        </group>
    );
}

export default function Globe3D() {
    return (
        <div className="w-full h-full">
            <Canvas camera={{ position: [0, 0, 7.6], fov: 44 }} dpr={[1, 1.5]}>
                <ambientLight intensity={3.2} />
                <pointLight position={[10, 18, 10]} intensity={2.6} />
                <pointLight position={[-10, -5, -10]} intensity={1.8} color="#B8E986" />

                <React.Suspense fallback={null}>
                    <Earth />
                </React.Suspense>

                <Stars radius={80} depth={40} count={1200} factor={3} saturation={0} fade speed={0.6} />
                <OrbitControls enableZoom={false} enablePan={false} enableRotate autoRotate={false} />
            </Canvas>
        </div>
    );
}
