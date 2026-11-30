import { useEffect, useState } from 'react';
import Slider from '../components/Slider';
import Categories from '../components/Categories';
import Bestsellers from '../components/Bestsellers';
import Festival from '../components/Festival';
import ScrollTop from '../components/ScrollTop';
import { getShopData } from '../api/client';
import type { Product } from '../types';

export default function Home() {
  const [items, setItems] = useState<Product[]>([]);
  const [cats, setCats] = useState({});

  useEffect(() => {
    getShopData()
      .then((d) => {
        setItems(d.Products || []);
        setCats(d.Categories || {});
      })
      .catch(() => {});
  }, []);

  const best = items.filter((p) => p.Tag?.bestSeller);

  return (
    <>
      <ScrollTop />
      <Slider />
      <Categories data={cats} />
      <Bestsellers list={best} />
      <Festival />
    </>
  );
}