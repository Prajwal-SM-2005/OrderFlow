import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, ShoppingBag, Shield, Truck } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();

  const roles = [
    {
      title: 'Customer',
      description: 'Browse products, place orders, and track deliveries',
      icon: ShoppingBag,
      path: '/customer/login',
      color: 'text-primary'
    },
    {
      title: 'Admin',
      description: 'Manage orders, products, and delivery assignments',
      icon: Shield,
      path: '/admin/login',
      color: 'text-accent'
    },
    {
      title: 'Delivery Staff',
      description: 'View assigned deliveries and update status',
      icon: Truck,
      path: '/delivery/login',
      color: 'text-primary'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-6">
            <Package className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            OrderTrack
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Complete Order Tracking & Management System
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Frontend simulation with role-based access for Customer, Admin, and Delivery Staff
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {roles.map((role) => {
            const Icon = role.icon;
            return (
              <Card
                key={role.title}
                className="cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1"
                onClick={() => navigate(role.path)}
              >
                <CardHeader className="text-center">
                  <div className="mx-auto w-12 h-12 bg-muted rounded-lg flex items-center justify-center mb-4">
                    <Icon className={`h-6 w-6 ${role.color}`} />
                  </div>
                  <CardTitle>{role.title}</CardTitle>
                  <CardDescription>{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" variant="outline">
                    Login as {role.title}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Features */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">System Features</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Customer Portal</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Product browsing with search</li>
                  <li>• Shopping cart management</li>
                  <li>• Order placement & history</li>
                  <li>• Real-time order tracking</li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Admin Dashboard</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Order management & analytics</li>
                  <li>• Product catalog CRUD</li>
                  <li>• Delivery staff assignment</li>
                  <li>• Status updates & tracking</li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Delivery Portal</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• View assigned deliveries</li>
                  <li>• Update delivery status</li>
                  <li>• Customer information</li>
                  <li>• Order details & addresses</li>
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Documentation</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Complete SRS & requirements</li>
                  <li>• UML & ER diagrams</li>
                  <li>• System design documents</li>
                  <li>• Test plans & cases</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
