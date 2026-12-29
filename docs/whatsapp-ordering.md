# WhatsApp ordering

Checkout now saves an unpaid request and prepares a message for the approved business number, +254 711 343 412. The customer enters their name, email, phone and town/address, reviews the saved items total, then opens WhatsApp and taps Send. The link does not send automatically. No claim is made that the shop received a message, accepted the order or received payment. Sign-in remains required so customers can find requests in My Orders.

Messages use server-priced items and a saved order reference, with the customer's name, phone, location and optional landmark. Email stays in the order record and is not added to the WhatsApp link. Delivery pricing is explicitly to be agreed; the WhatsApp items total excludes delivery. No online payment or IntaSend call is initiated by this flow. Existing online orders/provider callbacks remain available for reconciliation and are not converted.

Retrying a pending checkout reuses its reference. Accepted/cancelled/completed requests do not trap a later identical purchase in an old checkout. WhatsApp can be reopened for a saved non-cancelled request from My Orders or the admin dashboard.

Business admin shows Awaiting shop confirmation and Unpaid. Accept order & allocate stock checks current availability and atomically deducts stock once, with inventory and fulfilment audit events. Ready/dispatched/delivered updates remain available for accepted WhatsApp orders; payment status stays unpaid. Cancellation before dispatch returns allocated stock once. Customers can cancel only pending requests; accepted orders require the shop. Insufficient stock, concurrent allocation and stale status changes fail safely.

Verified sales totals still include only provider-verified live payments. Offline payment collection, delivery charges and any final invoice must be agreed and reconciled by the business separately; accepting or completing a WhatsApp order never fabricates payment verification.

Release: deploy the frontend and API together by merging the PR through the normal Vercel flow. No new provider account, WhatsApp API subscription, secret or Firebase rule change is required. The link opens the customer's WhatsApp app/web session; the customer sends it. No real customer message/payment was sent during testing.

Validation: local Firebase emulators and development accounts only. The existing commerce suite and new WhatsApp cases cover authoritative pricing, idempotency, authentication/ownership, no provider initiation, accept-once/cancel-once allocation, competing orders and dashboard labels. Browser checks cover saving a request, encoded message details, admin acceptance, stock and persistence. Production data is not changed by this PR.
