export function formatLinerSizeCode({ amputation, material, suspensionCode, thicknessCode, circumference }) {
  if (amputation === "transtibial" && material === "s30") {
    return `LNR-SIL-${suspensionCode}-${thicknessCode}-${circumference}-30`;
  }
  if (amputation === "transtibial" && material === "s40") {
    return `LNR-SIL-${suspensionCode}-3-${circumference}-40`;
  }
  if (amputation === "transfemoral" && material === "s40" && suspensionCode === "L") {
    return `LNR-TF-SIL-L-2-${circumference}-40`;
  }
  const isSilicone = material === "s30" || material === "s40";
  if ((amputation === "transtibial" || amputation === "transfemoral") && !isSilicone) {
    const gelThickness = thicknessCode === "6" ? "3-6" : thicknessCode === "9" ? "3-9" : thicknessCode;
    return `LNR-GEL-${suspensionCode}-${gelThickness}-${circumference}`;
  }
  return `LNR-${circumference}`;
}

const ttSiliconeSizes = [16, 18, 20, 21, 22, 23.5, 25, 26.5, 28, 30, 32, 34, 36, 38, 40, 42, 45];
const tfSiliconeSizes = [25, 26.5, 28, 30, 32, 34, 36, 38, 40, 42, 45, 50, 55];
const gelSizes = ["S", "M", "L", "XL", "XXL"];

export function getLinerSizeOptions(suspension, material) {
  if (!["Pin", "Cushion"].includes(suspension) || !["Silicone", "Gel"].includes(material)) {
    throw new Error("Select a valid liner suspension and material before requesting sizes.");
  }
  const suspensionCode = suspension === "Pin" ? "L" : "C";
  const variants = material === "Gel"
    ? [{ amputation: "transtibial", material: "gel", thicknesses: ["3", "6", "9"], sizes: gelSizes }]
    : [
        { amputation: "transtibial", material: "s30", thicknesses: ["3", "6"], sizes: ttSiliconeSizes },
        { amputation: "transtibial", material: "s40", thicknesses: ["3"], sizes: ttSiliconeSizes },
        ...(suspension === "Pin"
          ? [{ amputation: "transfemoral", material: "s40", thicknesses: ["2"], sizes: tfSiliconeSizes }]
          : []),
      ];

  return variants.flatMap((variant) =>
    variant.thicknesses.flatMap((thicknessCode) =>
      variant.sizes.map((circumference) => {
        const code = formatLinerSizeCode({
          amputation: variant.amputation,
          material: variant.material,
          suspensionCode,
          thicknessCode,
          circumference,
        });
        return { value: code, label: code };
      }),
    ),
  );
}
