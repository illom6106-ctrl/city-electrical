import { useState } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Categories from '../components/Categories';
import Products from '../components/Products';
import Collection from '../components/Collection';
import Why from '../components/Why';
import Contact from '../components/Contact';
export default function Home() {
  const [cat, setCat] = useState('all');
  return (
    <>
      <Hero /><About /><Categories selected={cat} onSelect={setCat} /><Products selected={cat} onSelect={setCat} />
      <Collection id="lighting" group="lighting" title="Modern lighting collection" note="Sample lighting items for visual demonstration only." tinted />
      <Collection id="accessories" group="accessories" title="Electrical accessories" note="Sample accessories for visual demonstration only." />
      <Why /><Contact />
    </>
  );
}
