import { EffectComposer, Bloom } from "@react-three/postprocessing";

function BloomEffects() {
  return (
    <EffectComposer>
      <Bloom
        intensity={0.9}
        luminanceThreshold={0.3}
        luminanceSmoothing={0.9}
        mipmapBlur
      />
    </EffectComposer>
  );
}

export default BloomEffects;