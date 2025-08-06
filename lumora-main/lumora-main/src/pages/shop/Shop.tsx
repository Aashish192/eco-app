import React from 'react';
import Navigation from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingBag, Star, Leaf } from 'lucide-react';

const Shop = () => {
  const products = [
    {
      id: 1,
      name: 'Solar Power Bank',
      price: '$49.99',
      rating: 4.8,
      category: 'Electronics',
      ecoScore: 95,
      image: '🔋'
    },
    {
      id: 2,
      name: 'Bamboo Water Bottle',
      price: '$24.99',
      rating: 4.6,
      category: 'Lifestyle',
      ecoScore: 89,
      image: '🎋'
    },
    {
      id: 3,
      name: 'LED Plant Grow Light',
      price: '$79.99',
      rating: 4.9,
      category: 'Gardening',
      ecoScore: 92,
      image: '🌱'
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-neon-green bg-clip-text text-transparent mb-4">
            Eco Shop
          </h1>
          <p className="text-xl text-muted-foreground">
            Sustainable products for a greener future
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="p-6 bg-surface-dark/50 backdrop-blur-md border-primary/20 hover:border-primary/40 transition-all duration-300">
              <div className="text-center space-y-4">
                <div className="text-6xl">{product.image}</div>
                <div>
                  <h3 className="text-xl font-bold text-primary">{product.name}</h3>
                  <p className="text-2xl font-bold text-neon-green mt-2">{product.price}</p>
                </div>
                
                <div className="flex items-center justify-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-primary">{product.rating}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {product.category}
                  </Badge>
                </div>

                <div className="flex items-center justify-center space-x-2">
                  <Leaf className="h-4 w-4 text-eco-secondary" />
                  <span className="text-sm text-primary">Eco Score: {product.ecoScore}%</span>
                </div>

                <Button variant="hero" className="w-full">
                  <ShoppingBag className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
};

export default Shop;