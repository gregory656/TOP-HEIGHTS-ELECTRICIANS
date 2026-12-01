import { FieldValue, type Firestore, type Transaction } from 'firebase-admin/firestore';
import { reject } from './commerce';
export async function whatsappInventory(tx: Transaction, db: Firestore, orderId: string, order: Record<string, unknown>, next: unknown, uid: string): Promise<Record<string,unknown>> {
  if (order.paymentMethod !== 'WHATSAPP') return {};
  const accepting = order.orderStatus === 'pending' && next === 'processed';
  const restoring = next === 'cancelled' && order.inventoryStatus === 'deducted';
  if (!accepting && !restoring) return {};
  const items = order.items as { productId:string; quantity:number }[];
  const products = await Promise.all(items.map(item=>tx.get(db.doc(`products/${item.productId}`))));
  products.forEach((snapshot,index)=>{
    const product=snapshot.data(), item=items[index];
    if (!product || !Number.isInteger(product.stock) || product.stock < 0) reject('A product needs stock review before updating this order.',409);
    if (accepting && (product!.active !== true || product!.published !== true || product!.status !== 'active' || product!.stock < item.quantity)) reject('There is not enough available stock to accept this order.',409);
    const quantity=product!.stock+(accepting ? -item.quantity : item.quantity);
    if (quantity < 0 || quantity > 1000000) reject('Stock would be outside the allowed range.',409);
  });
  products.forEach((snapshot,index)=>{
    const previous=snapshot.data()!, item=items[index], quantity=previous.stock+(accepting ? -item.quantity : item.quantity);
    tx.update(snapshot.ref,{stock:quantity,version:Number(previous.version||0)+1,updatedAt:FieldValue.serverTimestamp()});
    tx.create(db.doc(`inventoryMovements/whatsapp-${accepting ? 'accept' : 'cancel'}-${orderId}-${item.productId}`),{orderId,productId:item.productId,type:accepting ? 'order_allocation' : 'order_cancel_return',quantity:item.quantity,previousQuantity:previous.stock,newQuantity:quantity,actor:uid,note:accepting ? 'WhatsApp order accepted; payment arranged separately' : 'Cancelled WhatsApp order returned to stock',createdAt:FieldValue.serverTimestamp()});
  });
  return accepting ? {inventoryStatus:'deducted',acceptedAt:FieldValue.serverTimestamp()} : {inventoryStatus:'returned'};
}
