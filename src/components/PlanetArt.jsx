// صورة الكوكب، وإن لم تتوفر صورة نرسم دائرة بلون الكوكب
function PlanetArt({ id, color, image, size }) {
  if (image) {
    return (
      <img
        className="block shrink-0 rounded-full h-auto"
        src={image}
        alt=""
        width={size}
        height={size}
        loading="lazy"
      />
    );
  }

  return (
    <span
      className={`block shrink-0 rounded-full ${id}`}
      style={{ width: size, height: size, backgroundColor: color }}
    />
  );
}

export default PlanetArt;
