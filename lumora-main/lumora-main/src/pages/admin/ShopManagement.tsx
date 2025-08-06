import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingBag, Package, DollarSign, TrendingUp } from 'lucide-react';

const ShopManagement = () => {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <ShoppingBag className="h-24 w-24 text-primary opacity-50" />
        </div>
        <h2 className="text-4xl font-bold text-primary">Shop Management</h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Complete e-commerce management system for sustainable products. 
          Manage inventory, orders, and product listings with ease.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20 text-center">
          <CardHeader>
            <Package className="h-12 w-12 text-primary mx-auto mb-4" />
            <CardTitle>Product Management</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Add, edit, and manage sustainable products with detailed descriptions
            </p>
          </CardContent>
        </Card>

        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20 text-center">
          <CardHeader>
            <ShoppingBag className="h-12 w-12 text-neon-green mx-auto mb-4" />
            <CardTitle>Inventory Control</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Track stock levels, set alerts, and manage product availability
            </p>
          </CardContent>
        </Card>

        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20 text-center">
          <CardHeader>
            <DollarSign className="h-12 w-12 text-cyber-blue mx-auto mb-4" />
            <CardTitle>Order Management</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Process orders, track shipments, and manage customer inquiries
            </p>
          </CardContent>
        </Card>

        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20 text-center">
          <CardHeader>
            <TrendingUp className="h-12 w-12 text-eco-secondary mx-auto mb-4" />
            <CardTitle>Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Sales reports, popular products, and revenue analytics
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
          <CardHeader>
            <CardTitle>Product Categories</CardTitle>
            <CardDescription>Organize your sustainable products</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                'Eco-friendly Home & Garden',
                'Sustainable Fashion',
                'Green Technology',
                'Organic Food & Beverages',
                'Recycled Materials',
                'Energy Efficient Products'
              ].map((category, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-surface-darker/30 rounded-lg">
                  <span className="text-primary">{category}</span>
                  <span className="text-sm text-muted-foreground">Coming Soon</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
          <CardHeader>
            <CardTitle>Development Roadmap</CardTitle>
            <CardDescription>Planned features and timeline</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Product Catalog</span>
                <span className="text-yellow-500">Phase 1</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Inventory Management</span>
                <span className="text-yellow-500">Phase 1</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Order Processing</span>
                <span className="text-gray-500">Phase 2</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Payment Integration</span>
                <span className="text-gray-500">Phase 2</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Analytics Dashboard</span>
                <span className="text-gray-500">Phase 3</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Customer Reviews</span>
                <span className="text-gray-500">Phase 3</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-surface-dark/50 backdrop-blur-md border-primary/20">
        <CardHeader>
          <CardTitle className="text-center">Sustainable E-commerce</CardTitle>
          <CardDescription className="text-center">
            Building a platform that promotes environmental consciousness through commerce
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <h4 className="font-bold text-primary mb-2">Eco-Friendly Products</h4>
              <p className="text-sm text-muted-foreground">
                Curated selection of sustainable and environmentally conscious products
              </p>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-2">Green Shipping</h4>
              <p className="text-sm text-muted-foreground">
                Carbon-neutral shipping options and eco-friendly packaging
              </p>
            </div>
            <div>
              <h4 className="font-bold text-primary mb-2">Community Impact</h4>
              <p className="text-sm text-muted-foreground">
                Supporting local artisans and sustainable businesses
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ShopManagement; 