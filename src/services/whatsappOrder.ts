import type { Order } from './orderModel';
export const BUSINESS_WHATSAPP = '254711343412';
type MessageOrder = Pick<Order,'orderId'|'orderReference'|'items'|'subtotal'|'customerInfo'>;
export function whatsappOrderMessage(order: MessageOrder) {
  const money = (value:number) => 'KES '+value.toLocaleString('en-KE',{maximumFractionDigits:2});
  return ['Hello Top Heights Electricals, I would like to arrange this order.', '', 'Order reference: '+(order.orderReference || order.orderId),
    ...order.items.map(item=>`${item.quantity} x ${item.name} - ${money(item.total)}`), '', 'Items total (before delivery): '+money(order.subtotal),
    'Name: '+order.customerInfo.fullName,'Phone: '+order.customerInfo.phone,'Delivery town/address: '+order.customerInfo.deliveryAddress,
    ...(order.customerInfo.landmark ? ['Landmark: '+order.customerInfo.landmark] : []), '',
    'Please confirm availability, delivery charges and payment arrangements. No payment has been made through the website.'].join('\n');
}
export const whatsappOrderUrl = (order: MessageOrder) => `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(whatsappOrderMessage(order))}`;
