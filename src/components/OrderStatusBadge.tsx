import { Badge } from './ui/badge';
import { Order } from '@/lib/mockData';

interface OrderStatusBadgeProps {
  status: Order['status'];
}

const statusConfig = {
  pending: { label: 'Pending', variant: 'secondary' as const },
  confirmed: { label: 'Confirmed', variant: 'default' as const },
  processing: { label: 'Processing', variant: 'default' as const },
  shipped: { label: 'Shipped', variant: 'default' as const },
  delivered: { label: 'Delivered', variant: 'default' as const },
  cancelled: { label: 'Cancelled', variant: 'destructive' as const },
};

export const OrderStatusBadge = ({ status }: OrderStatusBadgeProps) => {
  const config = statusConfig[status];
  return <Badge variant={config.variant}>{config.label}</Badge>;
};
