import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useOrders } from '../hooks/useOrders';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { User, Package, MapPin } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
export function ProfilePage() {
  const {
    user,
    logout
  } = useAuth();
  const {
    getUserOrders
  } = useOrders();
  if (!user) return <div className="text-center py-20">Iltimos, tizimga kiring</div>;
  const orders = getUserOrders(user.id);
  return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <div className="w-full md:w-1/4 space-y-6">
          <Card className="p-6 text-center">
            <div className="w-24 h-24 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4 text-rose-600">
              <User className="h-10 w-10" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
            <p className="text-gray-500 text-sm mb-6">{user.phone}</p>
            <Button variant="outline" onClick={logout} className="w-full">
              Chiqish
            </Button>
          </Card>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-8">
          {/* Orders */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <Package className="h-6 w-6 text-rose-500" />
              Buyurtmalar tarixi
            </h2>

            {orders.length > 0 ? <div className="space-y-4">
                {orders.map(order => <Card key={order.id} className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="font-bold text-gray-900">
                          Buyurtma #{order.id.slice(0, 8)}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge variant={order.status === 'delivered' ? 'success' : 'warning'}>
                        {order.status === 'pending' ? 'Kutilmoqda' : order.status}
                      </Badge>
                    </div>
                    <div className="space-y-2 mb-4">
                      {order.items.map((item, idx) => <div key={idx} className="flex justify-between text-sm">
                          <span className="text-gray-600">
                            {item.product.name} x {item.quantity}
                          </span>
                          <span className="font-medium">
                            {(item.product.price * item.quantity).toLocaleString()}{' '}
                            so'm
                          </span>
                        </div>)}
                    </div>
                    <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                      <span className="text-sm text-gray-500">Jami:</span>
                      <span className="font-bold text-lg text-gray-900">
                        {order.totalPrice.toLocaleString()} so'm
                      </span>
                    </div>
                  </Card>)}
              </div> : <Card className="p-8 text-center text-gray-500">
                Sizda hali buyurtmalar yo'q
              </Card>}
          </div>

          {/* Addresses (Placeholder) */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <MapPin className="h-6 w-6 text-rose-500" />
              Manzillar
            </h2>
            <Card className="p-8 text-center text-gray-500">
              Hozircha saqlangan manzillar yo'q
            </Card>
          </div>
        </div>
      </div>
    </div>;
}