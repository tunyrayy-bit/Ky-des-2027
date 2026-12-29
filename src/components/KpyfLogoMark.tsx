import { KPYF_LOGO_URL } from '../lib/kpyfLogo';

interface KpyfLogoMarkProps {
  size?: number;
  className?: string;
}

export function KpyfLogoMark({ size = 128, className = '' }: KpyfLogoMarkProps) {
  return (
    <img
      src={KPYF_LOGO_URL}
      width={size}
      height={size}
      alt="Official Kwara Progressive Youth Forum logo"
      referrerPolicy="no-referrer"
      style={{ width: size, height: size }}
      className={`shrink-0 object-contain select-none mix-blend-multiply ${className}`}
      draggable={false}
    />
  );
}
