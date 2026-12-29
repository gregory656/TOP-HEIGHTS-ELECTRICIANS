import { useEffect, useRef, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Alert, Avatar, Box, Button, Divider, Drawer, IconButton, Stack, TextField, Typography } from '@mui/material';
import { Add, Close, Delete, Remove, WhatsApp } from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../context/CartContext';
import { createOrderWithItems, type OrderQuote } from '../services/orderService';
import { whatsappOrderUrl } from '../services/whatsappOrder';
const money = (amount:number) => 'KES '+amount.toLocaleString('en-KE',{maximumFractionDigits:2});
export default function CheckoutSidebar({ open, onClose }: { open:boolean; onClose:()=>void }) {
  const { user, isAuthenticated, setLoginModalOpen } = useAuth();
  const { cartItems, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const [step,setStep] = useState<'cart'|'details'|'saved'>('cart');
  const [busy,setBusy] = useState(false), [error,setError] = useState('');
  const lock=useRef(false);
  const [form,setForm] = useState({fullName:'',email:'',phone:'',address:'',landmark:''});
  const [saved,setSaved] = useState<{quote:OrderQuote;url:string}|null>(null);
  useEffect(()=>{setForm(current=>({...current,fullName:current.fullName||user?.name||'',email:current.email||user?.email||''}));},[user?.name,user?.email]);
  const close=()=>{if(!busy){setStep('cart');setError('');onClose();}};
  async function prepare() {
    if(lock.current||!user||!cartItems.length)return;
    if(!form.fullName.trim()||!form.email.trim()||!form.phone.trim()||form.address.trim().length<2){setError('Enter your name, email, phone and delivery town/address.');return;}
    lock.current=true;setBusy(true);setError('');
    try {
      const quote=await createOrderWithItems({userId:user.uid,...form,paymentMethod:'WHATSAPP',items:cartItems.map(item=>({productId:item.productId,quantity:item.quantity}))});
      const url=whatsappOrderUrl({orderId:quote.orderId,orderReference:quote.orderReference,items:quote.items,subtotal:quote.subtotal,customerInfo:{fullName:form.fullName,email:form.email,phone:form.phone,deliveryAddress:form.address,landmark:form.landmark}});
      setSaved({quote,url});setStep('saved');
    }catch(e){setError(e instanceof Error?e.message:'Could not save your request. Please try again.');}
    finally{lock.current=false;setBusy(false);}
  }
  return <Drawer sx={{zIndex:theme=>theme.zIndex.modal-1}} anchor="right" open={open} onClose={close} PaperProps={{sx:{width:{xs:'100%',sm:460},maxWidth:'100%',bgcolor:'background.paper'}}}><Box sx={{p:{xs:2.5,sm:3}}}>
    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{mb:3}}><Typography variant="h5" component="h2">{step==='cart'?'Your cart':step==='details'?'Delivery details':'Your order request'}</Typography><IconButton aria-label="Close checkout" disabled={busy} onClick={close}><Close /></IconButton></Stack>
    {error&&<Alert severity="error" sx={{mb:2}}>{error}</Alert>}
    {step==='cart'&&<><Alert severity="info" sx={{mb:2}}>Order through WhatsApp. The shop will confirm availability, delivery and payment arrangements.</Alert>{!cartItems.length?<Typography>Your cart is empty.</Typography>:<Stack spacing={2}>{cartItems.map(item=><Box key={item.productId} sx={{display:'flex',gap:1.5,alignItems:'center'}}><Avatar src={item.image} alt="" variant="rounded" sx={{width:64,height:64}}/><Box sx={{flex:1,minWidth:0}}><Typography fontWeight={650}>{item.name}</Typography><Typography variant="body2">{money(item.price*item.quantity)}</Typography><Stack direction="row" alignItems="center"><IconButton aria-label={'Decrease '+item.name} onClick={()=>item.quantity<=1?removeFromCart(item.productId):updateQuantity(item.productId,item.quantity-1)}><Remove/></IconButton><Typography>{item.quantity}</Typography><IconButton aria-label={'Increase '+item.name} disabled={item.quantity>=Math.min(item.stock??99,99)} onClick={()=>updateQuantity(item.productId,item.quantity+1)}><Add/></IconButton></Stack></Box><IconButton aria-label={'Remove '+item.name} onClick={()=>removeFromCart(item.productId)}><Delete/></IconButton></Box>)}<Divider/><Typography variant="h6">Items total: {money(cartTotal)}</Typography><Typography variant="body2" color="text.secondary">Delivery charges will be agreed with the shop.</Typography><Button variant="contained" size="large" onClick={()=>{if(!isAuthenticated){setLoginModalOpen(true);return;}setError('');setStep('details');}}>Continue to order details</Button>{!isAuthenticated&&<Typography variant="body2">Sign in to save your request and view it in My Orders.</Typography>}</Stack>}</>}
    {step==='details'&&<Box component="form" onSubmit={event=>{event.preventDefault();void prepare();}}><Stack spacing={2}>
      <Typography color="text.secondary">We will save your request before preparing the WhatsApp message. No online payment is taken.</Typography>
      <TextField required fullWidth label="Full name" autoComplete="name" value={form.fullName} disabled={busy} onChange={e=>setForm({...form,fullName:e.target.value})}/>
      <TextField required fullWidth type="email" label="Email" autoComplete="email" value={form.email} disabled={busy} onChange={e=>setForm({...form,email:e.target.value})}/>
      <TextField required fullWidth label="Phone number" type="tel" autoComplete="tel" value={form.phone} disabled={busy} onChange={e=>setForm({...form,phone:e.target.value})}/>
      <TextField required fullWidth label="Delivery town or address" multiline minRows={2} value={form.address} helperText="A town or nearby town is fine. Add a street or delivery point if known." disabled={busy} onChange={e=>setForm({...form,address:e.target.value})}/>
      <TextField fullWidth label="Nearby landmark (optional)" value={form.landmark} disabled={busy} onChange={e=>setForm({...form,landmark:e.target.value})}/>
      <Typography fontWeight={700}>Items total: {money(cartTotal)}</Typography><Button type="submit" variant="contained" size="large" disabled={busy}>{busy?'Saving request...':'Prepare WhatsApp order'}</Button><Button disabled={busy} onClick={()=>setStep('cart')}>Back to cart</Button>
    </Stack></Box>}
    {step==='saved'&&saved&&<Stack spacing={2}>
      <Alert severity="success">Request saved - awaiting shop confirmation.</Alert><Typography variant="body2" sx={{overflowWrap:'anywhere'}}>Reference: {saved.quote.orderReference || saved.quote.orderId}</Typography>
      {saved.quote.items.map(item=><Typography key={item.productId}>{item.quantity} x {item.name} - {money(item.total)}</Typography>)}<Divider/><Typography variant="h6">Items total: {money(saved.quote.subtotal)}</Typography><Typography>Delivery and payment will be agreed with the shop. Stock is not reserved until the shop accepts your request.</Typography><Alert severity="info">Open WhatsApp and tap Send. Opening the message does not send it automatically or confirm the order. Your name, phone and delivery details are included in the WhatsApp link.</Alert>
      <Button component="a" href={saved.url} target="_blank" rel="noopener noreferrer" variant="contained" size="large" startIcon={<WhatsApp/>}>Send order on WhatsApp</Button><Button component={RouterLink} to="/profile" onClick={close}>View My Orders</Button><Button onClick={()=>{clearCart();close();}}>Finish and clear cart</Button>
    </Stack>}
  </Box></Drawer>;
}
