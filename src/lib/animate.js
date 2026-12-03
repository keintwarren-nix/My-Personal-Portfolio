import gsap from 'gsap';

// Promise wrapper so we can wait for GSAP tweens with async/await
export function animate(target, duration, properties) {
  return new Promise((resolve) => {
    if (!target || (Array.isArray(target) && target.length === 0)) {
      resolve();
      return;
    }

    gsap.to(target, {
      ...properties,
      duration,
      onComplete: resolve,
    });
  });
}

// Stop running animations before reversing a sequence
export function killTweens(target) {
  if (!target) return;
  gsap.killTweensOf(target);
}
