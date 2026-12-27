import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls, Float, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function EnergyParticles({ color, speed }) {
  const group = useRef();
  const particles = useMemo(() => Array.from({ length: 24 }, (_, i) => ({ offset: i / 24, y: (Math.random() - 0.5) * 0.09 })), []);
  useFrame(({ clock }) => {
    if (!group.current) return;
    group.current.children.forEach((child, i) => {
      const t = (clock.elapsedTime * speed * 0.16 + particles[i].offset) % 1;
      child.position.set(-2.25 + t * 4.45, particles[i].y + Math.sin(t * 12 + i) * 0.025, 0.08);
      child.material.opacity = 0.45 + Math.sin(t * Math.PI) * 0.5;
    });
  });
  return <group ref={group}>{particles.map((p, i) => <mesh key={i}><sphereGeometry args={[0.025 + (i%3)*0.006, 12, 12]} /><meshBasicMaterial color={color} transparent toneMapped={false} /></mesh>)}</group>;
}

function MeterModel({ load, color }) {
  const rotor = useRef();
  useFrame((_, delta) => { if (rotor.current) rotor.current.rotation.y += delta * (0.3 + load * 0.25); });
  return <group position={[-0.45, 0, 0]}>
    <mesh castShadow><boxGeometry args={[1.15, 1.55, 0.42]} /><meshStandardMaterial color="#18263a" metalness={0.72} roughness={0.25} /></mesh>
    <mesh position={[0,0.05,0.22]}><boxGeometry args={[0.92,1.24,0.035]} /><meshPhysicalMaterial color="#0b1727" roughness={0.16} metalness={0.3} clearcoat={1} /></mesh>
    <mesh position={[0,0.42,0.25]}><boxGeometry args={[0.7,0.34,0.025]} /><meshBasicMaterial color="#062c37" /></mesh>
    <Html position={[0,0.42,0.29]} center distanceFactor={4}><div className="meter-screen"><span>SBPDCL SMART</span><strong>{load.toFixed(2)} <small>kW</small></strong><i>GRID CONNECTED</i></div></Html>
    <mesh ref={rotor} position={[0,-0.48,0.25]}><torusGeometry args={[0.12,0.018,8,40]} /><meshBasicMaterial color={color} /></mesh>
    <mesh position={[0,-0.48,0.27]}><sphereGeometry args={[0.035,12,12]} /><meshBasicMaterial color={color} /></mesh>
    {[-0.32,0,0.32].map((x,i)=><mesh key={i} position={[x,-0.69,0.23]}><boxGeometry args={[0.12,0.035,0.025]} /><meshStandardMaterial color="#62758d" metalness={0.8} /></mesh>)}
    <Html position={[0,1.08,0]} center><div className="scene-tag">SMART METER <span>• LIVE</span></div></Html>
    <Html position={[-0.1,-1.12,0]} center><div className="scene-metric">VOLTAGE <b>234.5 V</b><br/>CURRENT <b>6.8 A</b></div></Html>
  </group>;
}

function HouseModel() {
  return <group position={[2.05,-0.08,0]}>
    <mesh position={[0,0.1,0]} castShadow><boxGeometry args={[1.1,0.85,0.8]} /><meshStandardMaterial color="#17283b" metalness={0.35} roughness={0.45} /></mesh>
    <mesh position={[0,0.67,0]} rotation={[0,0,Math.PI/4]}><coneGeometry args={[0.78,0.72,4]} /><meshStandardMaterial color="#243d55" metalness={0.4} roughness={0.35} /></mesh>
    <mesh position={[0.28,-0.04,0.41]}><boxGeometry args={[0.22,0.42,0.035]} /><meshStandardMaterial color="#00b8c9" emissive="#00b8c9" emissiveIntensity={0.4} /></mesh>
    <mesh position={[-0.24,0.2,0.415]}><boxGeometry args={[0.22,0.22,0.035]} /><meshBasicMaterial color="#00eaff" /></mesh>
    <Html position={[0,1.25,0]} center><div className="scene-tag">HOME LOAD <span>• ACTIVE</span></div></Html>
  </group>;
}

function SceneContent({ load }) {
  const critical = load > 4;
  const medium = load >= 2.8;
  const color = critical ? '#ff405e' : medium ? '#ffb547' : '#00f0ff';
  return <>
    <ambientLight intensity={0.8} /><pointLight position={[0,3,3]} intensity={1.6} color="#00d9ff" /><pointLight position={[-3,1,2]} intensity={1.2} color="#7000ff" />
    <Float speed={1.1} rotationIntensity={0.04} floatIntensity={0.12}>
      <MeterModel load={load} color={color} /><HouseModel />
      <mesh position={[0.85,0,0]}><cylinderGeometry args={[0.035,0.035,4.5,12]} /><meshBasicMaterial color={color} transparent opacity={0.24} /></mesh>
      <EnergyParticles color={color} speed={critical ? 3.8 : medium ? 2.3 : 1.2} />
    </Float>
    <ContactShadows position={[0,-1.2,0]} opacity={0.35} scale={7} blur={2.5} far={3} />
    <OrbitControls enablePan={false} minDistance={4} maxDistance={9} minPolarAngle={Math.PI/3} maxPolarAngle={Math.PI/2.05} />
  </>;
}

export default function Meter3DScene({ load }) {
  const controls = useRef();
  return <div className="scene-wrap">
    <Canvas shadows camera={{ position:[0,1.7,6.3], fov:42 }} dpr={[1,1.7]}>
      <SceneContent load={load} />
    </Canvas>
    <div className="scene-legend"><span><i className="dot cyan"/> Grid → Meter → Home</span><span>DRAG TO INSPECT</span></div>
    <div className="scene-frequency">FREQUENCY <b>50.02 Hz</b></div>
  </div>;
}
