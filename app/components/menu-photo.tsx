import { assetPath } from '../asset-path';
import type { MenuItem } from '../naruci/menu';
import styles from './menu-photo.module.css';

export default function MenuPhoto({ item, className = '', loading = 'lazy' }: { item: MenuItem; className?: string; loading?: 'lazy' | 'eager' }) {
  if (item.photo) return <img className={className} src={assetPath(`/assets/${item.photo}`)} alt={item.name} width="585" height="780" loading={loading} />;
  return <div className={`${styles.placeholder} ${className}`} role="img" aria-label={`${item.name} — fotografija uskoro`}>
    <span aria-hidden="true">KŠ</span><small aria-hidden="true">Fotografija uskoro</small>
  </div>;
}
