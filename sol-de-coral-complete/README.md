# Sol De Coral — Web + Admin + Tienda

## Estructura
```
/                   → Página de inicio (marketing)
/tienda             → Tienda con piezas disponibles
/exito              → Confirmación de compra
/admin              → Dashboard administrativo (Payload CMS)
/api/checkout       → Crea sesión de pago Stripe
/api/webhook        → Actualiza piezas vendidas automáticamente
```

---

## 1. Instalación

```bash
npm install
```

---

## 2. Variables de entorno

Renombra `.env.local` (ya existe) y completa las claves de Stripe:

```env
PAYLOAD_SECRET=sol-de-coral-local-dev-secret
DATABASE_URL=file:./payload.db

STRIPE_SECRET_KEY=sk_test_...       # de stripe.com/dashboard
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...     # después de crear el webhook

NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### Obtener claves de Stripe (gratis):
1. Crea cuenta en https://stripe.com
2. Ve a **Developers → API Keys**
3. Copia `Publishable key` y `Secret key` (modo Test primero)
4. Pégalos en `.env.local`

---

## 3. Levantar en local

```bash
npm run dev
```

- Frontend: http://localhost:3000
- Tienda: http://localhost:3000/tienda
- Admin: http://localhost:3000/admin

---

## 4. Primer acceso al admin

1. Abre http://localhost:3000/admin
2. Haz clic en **Create first user**
3. Crea tu cuenta admin (email + contraseña)
4. Ya puedes añadir piezas, ver órdenes, editar contenido

---

## 5. Añadir tu primera pieza (admin)

1. Entra al admin → **Pieces**
2. Clic en **Create New**
3. Completa: nombre, precio, categoría, imagen principal
4. Cambia el estado a **Disponible**
5. Guarda
6. Ve a http://localhost:3000/tienda — la pieza aparece lista para comprar

---

## 6. Configurar Stripe Webhook (para producción)

Cuando publiques el sitio:

1. Ve a https://dashboard.stripe.com/webhooks
2. Clic en **Add endpoint**
3. URL: `https://tudominio.com/api/webhook`
4. Evento: `checkout.session.completed`
5. Copia el **Webhook secret** (empieza con `whsec_`)
6. Pégalo en tu variable `STRIPE_WEBHOOK_SECRET`

**En local para testear el webhook:**
```bash
stripe listen --forward-to localhost:3000/api/webhook
```
(requiere instalar Stripe CLI: https://stripe.com/docs/stripe-cli)

---

## 7. Flujo de compra

1. Cliente ve la tienda en `/tienda`
2. Hace clic en **Comprar**
3. Va a la página de pago de Stripe (seguro, con card form)
4. Paga con tarjeta
5. Regresa a `/exito` con confirmación
6. Automáticamente: la pieza se marca como **Vendida** en el admin y se crea una Orden

---

## 8. Módulos del admin

| Módulo | Para qué sirve |
|--------|----------------|
| **Pieces** | Añadir/editar/vender piezas |
| **Orders** | Ver órdenes, añadir número de rastreo |
| **Media** | Subir fotos de piezas |
| **FAQs** | Editar preguntas frecuentes |
| **Users** | Gestionar acceso al admin |
| **Homepage** | Editar textos del inicio |
| **Site Settings** | Nombre, logo, Instagram, email |

---

## 9. Pasar a producción

1. Cambia claves de Stripe de `sk_test_` a `sk_live_`
2. Actualiza `NEXT_PUBLIC_BASE_URL` con tu dominio real
3. Configura el webhook de Stripe con tu dominio real
4. Despliega en Vercel (recomendado) o Railway

---

## Soporte
Instagram: @soldecoral.pr
