export interface IImageStandardPreset {
  width: number;
  height: number;
  quality: number;
  label: string;
}

export const IMAGE_PRESETS: Record<
  "insumos" | "instrumentales" | "cursos",
  IImageStandardPreset
> = {
  insumos: {
    width: 800,
    height: 600,
    quality: 0.84,
    label: "800×600 px (4:3 · WebP)",
  },
  instrumentales: {
    width: 800,
    height: 600,
    quality: 0.84,
    label: "800×600 px (4:3 · WebP)",
  },
  cursos: {
    width: 1200,
    height: 675,
    quality: 0.84,
    label: "1200×675 px (16:9 · WebP)",
  },
};

/**
 * Redimensiona y recorta al centro (modo cover, sin deformar) cualquier imagen
 * al tamaño estándar del sitio y la exporta en WebP ligero antes de subirla a Storage.
 */
export async function resizeImageToStandard(
  file: File,
  preset: IImageStandardPreset
): Promise<{ blob: Blob; ext: string; contentType: string }> {
  // Videos y SVGs se suben sin pasar por canvas
  if (!file.type.startsWith("image/") || file.type === "image/svg+xml") {
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "bin";
    return { blob: file, ext, contentType: file.type || "application/octet-stream" };
  }

  const bitmap = await loadImageElement(file);

  const canvas = document.createElement("canvas");
  canvas.width = preset.width;
  canvas.height = preset.height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("No se pudo inicializar el contexto de imagen en el navegador.");
  }

  // Fondo blanco limpio para PNGs con transparencia antes de recortar
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, preset.width, preset.height);

  // Cálculo de recorte centrado (object-cover) para no deformar la foto
  const srcRatio = bitmap.width / bitmap.height;
  const dstRatio = preset.width / preset.height;

  let sx = 0;
  let sy = 0;
  let sWidth = bitmap.width;
  let sHeight = bitmap.height;

  if (srcRatio > dstRatio) {
    // Imagen más ancha: recortar lados
    sWidth = bitmap.height * dstRatio;
    sx = (bitmap.width - sWidth) / 2;
  } else {
    // Imagen más alta: recortar arriba/abajo
    sHeight = bitmap.width / dstRatio;
    sy = (bitmap.height - sHeight) / 2;
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(
    bitmap,
    sx,
    sy,
    sWidth,
    sHeight,
    0,
    0,
    preset.width,
    preset.height
  );

  const webpBlob = await canvasToBlob(canvas, "image/webp", preset.quality);
  if (webpBlob && webpBlob.type === "image/webp") {
    return { blob: webpBlob, ext: "webp", contentType: "image/webp" };
  }

  // Fallback a JPEG si un navegador antiguo no soporta WebP en canvas
  const jpegBlob = await canvasToBlob(canvas, "image/jpeg", preset.quality);
  if (!jpegBlob) {
    throw new Error("No se pudo procesar la imagen.");
  }
  return { blob: jpegBlob, ext: "jpg", contentType: "image/jpeg" };
}

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("El archivo seleccionado no es una imagen válida."));
    };
    img.src = objectUrl;
  });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality: number
): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), mimeType, quality);
  });
}
