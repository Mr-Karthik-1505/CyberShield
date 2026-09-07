import { useFrame } from "@react-three/fiber";
import { useThree } from "@react-three/fiber";

function CameraRig() {

  const { camera } = useThree();

  useFrame(({ clock }) => {

    const t = clock.getElapsedTime();

    camera.position.x = Math.sin(t * 0.15) * 24;
    camera.position.z = Math.cos(t * 0.15) * 24;
    camera.position.y = 8 + Math.sin(t * 0.3) * 2;

    camera.lookAt(0,0,0);

  });

  return null;
}

export default CameraRig;