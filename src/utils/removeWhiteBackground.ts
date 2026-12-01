const keyedImageCache = new Map<string, Promise<string | null>>();

export function removeWhiteBackground(source: string): Promise<string | null> {
  const cached = keyedImageCache.get(source);
  if (cached) return cached;

  const result = new Promise<string | null>((resolve) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) {
        console.warn(`Canvas keying unavailable for ${source}; using multiply blending.`);
        resolve(null);
        return;
      }

      try {
        context.drawImage(image, 0, 0);
        const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imageData.data;
        for (let index = 0; index < pixels.length; index += 4) {
          const red = pixels[index];
          const green = pixels[index + 1];
          const blue = pixels[index + 2];
          const brightness = (red + green + blue) / 3;
          const chroma = Math.max(red, green, blue) - Math.min(red, green, blue);
          if (brightness > 246) {
            pixels[index + 3] = 0;
          } else if (brightness > 236 && chroma < 18) {
            pixels[index + 3] = Math.round(pixels[index + 3] * (246 - brightness) / 10);
          }
        }
        context.putImageData(imageData, 0, 0);
        const webp = canvas.toDataURL("image/webp", 0.92);
        resolve(webp.startsWith("data:image/webp") ? webp : canvas.toDataURL("image/png"));
      } catch (error) {
        console.warn(`Canvas keying failed for ${source}; using multiply blending.`, error);
        resolve(null);
      }
    };
    image.onerror = () => {
      console.warn(`Could not load ${source} for canvas keying; using multiply blending.`);
      resolve(null);
    };
    image.src = source;
  });

  keyedImageCache.set(source, result);
  return result;
}
