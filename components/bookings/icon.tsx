/* eslint-disable @next/next/no-img-element */
export function Icon({ name, size = 16 }: { name: string; size?: number }) {
  return <img src={`/figma/b/${name}.svg`} alt="" width={size} height={size} className="shrink-0" style={{ width: size, height: size }} />;
}
