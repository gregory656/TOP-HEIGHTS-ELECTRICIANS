const {test}=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs'),vm=require('node:vm'),ts=require('typescript');
function load(file){const code=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText;const context={exports:{}};vm.runInNewContext(code,context);return context.exports;}
const {whatsappOrderUrl,whatsappOrderMessage}=load('src/services/whatsappOrder.ts');
test('WhatsApp message targets the fixed shop number, encodes delivery details and never claims payment',()=>{
 const order={orderId:'ref-123',subtotal:3300,items:[{productId:'1',name:'Panel & inverter',quantity:2,total:3300}],customerInfo:{fullName:'A Customer',phone:'0712345678',email:'private@example.test',deliveryAddress:'Voi & nearby town',landmark:'Near the school'}};
 const url=new URL(whatsappOrderUrl(order));assert.equal(url.origin,'https://wa.me');assert.equal(url.pathname,'/254711343412');assert.equal(url.searchParams.get('text'),whatsappOrderMessage(order));assert.ok(url.searchParams.get('text').includes('2 x Panel & inverter'));assert.ok(url.searchParams.get('text').includes('before delivery'));assert.ok(url.searchParams.get('text').includes('No payment has been made'));assert.ok(!url.searchParams.get('text').includes(order.customerInfo.email));
});
const {normalizeOrder,isVerifiedSale,orderPaymentLabel,orderFulfilmentLabel}=load('src/services/orderModel.ts');
test('WhatsApp dashboard records remain unpaid and never count as verified sales',()=>{
 const order=normalizeOrder('wa',{paymentMethod:'WHATSAPP',schemaVersion:2,paymentEnvironment:'live',paymentStatus:'pending',paymentVerified:false,orderStatus:'pending'});
 assert.equal(order.paymentMethod,'WHATSAPP');assert.equal(isVerifiedSale(order),false);assert.ok(orderPaymentLabel(order).includes('Unpaid'));assert.equal(orderFulfilmentLabel(order),'Awaiting shop confirmation');assert.equal(isVerifiedSale({...order,paymentStatus:'paid',paymentVerified:true}),false);
});

test('WhatsApp displays the short reference without changing internal tracking IDs',()=>{
 const order={orderId:'internal-long-id',orderReference:'TH001',subtotal:10,items:[],customerInfo:{fullName:'Test',phone:'0712345678',deliveryAddress:'Voi'}};
 assert.ok(whatsappOrderMessage(order).includes('Order reference: TH001'));assert.ok(!whatsappOrderMessage(order).includes('internal-long-id'));
 const normalized=normalizeOrder('internal-long-id',{...order,archivedFromHistory:true});assert.equal(normalized.id,'internal-long-id');assert.equal(normalized.orderReference,'TH001');assert.equal(normalized.archivedFromHistory,true);
});
