import type { PackageVariant, Product } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface PackageSelectorProps {
  variants: Product['variants'];
  variant: PackageVariant;
  onSelect: (variantId: string) => void;
}

export function PackageSelector({ variants, variant, onSelect }: PackageSelectorProps) {
  const { language, t } = useLanguage();

  if (variants.length === 1) return <span className="text-warm-muted">{variant.label[language]}</span>;

  return (
    <select aria-label={t.packageSize} value={variant.id} onChange={(event) => onSelect(event.target.value)}
      className="block min-h-11 w-full rounded-lg border border-warm-border bg-cream-25 px-2 text-sm text-warm-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-caramel-700">
      {variants.map((option) => <option key={option.id} value={option.id}>{option.label[language]}</option>)}
    </select>
  );
}
