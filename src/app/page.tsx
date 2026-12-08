import { SceneHost } from "@/scenes/SceneHost";
import { SmoothScrollProvider } from "@/components/fx/SmoothScrollProvider";

export default function Home() {
  return (
    <div className="experience-shell">
      <SmoothScrollProvider>
        <main id="main-content">
          <SceneHost />
        </main>
      </SmoothScrollProvider>
    </div>
  );
}
