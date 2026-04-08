import { useEffect } from "react";

export function useScrollSync(stepRefs, setActiveStep) {
  useEffect(() => {
    const nodes = stepRefs.current.filter(Boolean);
    if (!nodes.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];

        if (!visible) {
          return;
        }

        setActiveStep(Number(visible.target.dataset.index));
      },
      {
        threshold: [0.35, 0.55, 0.75],
        rootMargin: "-12% 0px -24% 0px",
      },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [stepRefs, setActiveStep]);
}
