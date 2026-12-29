import { Link } from 'react-router-dom';

export type BrandLogoVariant = 'horizontal' | 'stacked' | 'icon' | 'light';
type BrandLogoProps = { variant?: BrandLogoVariant; className?: string; link?: boolean };

const logoFiles: Record<BrandLogoVariant, { src: string; width: number; height: number }> = {
  horizontal: { src: '/assets/logo/logo-horizontal-location-pin.png', width: 2172, height: 724 },
  stacked: { src: '/assets/logo/logo-stacked.svg', width: 280, height: 128 },
  icon: { src: '/assets/logo/logo-location-icon.png', width: 512, height: 512 },
  light: { src: '/assets/logo/logo-location-icon.png', width: 512, height: 512 }
};

export default function BrandLogo({ variant = 'horizontal', className = '', link = true }: BrandLogoProps) {
  const logo = logoFiles[variant];
  const image = <img src={logo.src} width={logo.width} height={logo.height} alt={variant === 'light' ? '' : 'Sell Gold Near Me'} />;
  const content = variant === 'light' ? <>{image}<span className="brand-logo-wordmark">Sell Gold Near Me</span></> : image;
  const classes = `brand-logo brand-logo-${variant}${className ? ` ${className}` : ''}`;
  return link ? <Link className={classes} to="/" aria-label="Sell Gold Near Me home">{content}</Link> : <span className={classes}>{content}</span>;
}
