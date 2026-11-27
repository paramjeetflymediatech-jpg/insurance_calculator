import React from 'react';
import {
  Baby, BriefcaseMedical, FileCheck, GraduationCap, Heart, HeartPulse,
  Map, Plane, Plus, Shield, Sparkles, Globe, ArrowUpRight
} from 'lucide-react';
import { INSURANCE_PRODUCTS, PRODUCT_GROUPS } from '../data/insuranceProducts';
import { InsuranceProduct } from '../types/products';

interface InsuranceProductCatalogProps {
  selectedProductId?: string;
  onSelect: (product: InsuranceProduct) => void;
}

const PRODUCT_ICONS: Record<string, React.ReactNode> = {
  Maple: <Map className="w-5 h-5" />,
  Plane: <Plane className="w-5 h-5" />,
  Globe: <Globe className="w-5 h-5" />,
  GraduationCap: <GraduationCap className="w-5 h-5" />,
  Shield: <Shield className="w-5 h-5" />,
  Heart: <Heart className="w-5 h-5" />,
  Sparkles: <Sparkles className="w-5 h-5" />,
  FileCheck: <FileCheck className="w-5 h-5" />,
  Baby: <Baby className="w-5 h-5" />,
  HeartPulse: <HeartPulse className="w-5 h-5" />,
  BriefcaseMedical: <BriefcaseMedical className="w-5 h-5" />,
  Plus: <Plus className="w-5 h-5" />
};

export const InsuranceProductCatalog: React.FC<InsuranceProductCatalogProps> = ({ selectedProductId, onSelect }) => (
  <section className="product-catalog" id="products" aria-labelledby="products-heading">
    <div className="section-heading">
      <div>
        <div className="section-eyebrow">Find your kind of cover</div>
        <h2 id="products-heading">What would you like to protect?</h2>
        <p>Choose a product to get a quote form built around your needs.</p>
      </div>
      <span className="catalog-count">12 coverage options</span>
    </div>

    <div className="product-groups">
      {PRODUCT_GROUPS.map((group) => (
        <div className="product-group" key={group.id}>
          <div className="product-group-heading">
            <span className={`group-mark group-mark-${group.id}`}>
              {group.id === 'travel' ? <Plane className="w-4 h-4" /> : group.id === 'life' ? <Heart className="w-4 h-4" /> : <HeartPulse className="w-4 h-4" />}
            </span>
            <div>
              <h3>{group.name}</h3>
              <p>{group.description}</p>
            </div>
          </div>
          <div className="product-grid">
            {INSURANCE_PRODUCTS.filter((product) => product.group === group.id).map((product) => {
              const isSelected = selectedProductId === product.id;
              return (
                <button
                  type="button"
                  className={`product-tile${isSelected ? ' is-selected' : ''}`}
                  key={product.id}
                  onClick={() => onSelect(product)}
                  aria-pressed={isSelected}
                >
                  <span className="product-tile-icon">{PRODUCT_ICONS[product.icon]}</span>
                  <span className="product-tile-content">
                    <span className="product-tile-highlight">{product.highlight}</span>
                    <span className="product-tile-title">{product.name}</span>
                    <span className="product-tile-description">{product.description}</span>
                  </span>
                  <ArrowUpRight className="product-tile-arrow w-4 h-4" />
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  </section>
);
