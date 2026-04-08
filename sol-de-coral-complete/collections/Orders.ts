import type { CollectionConfig } from 'payload'

export const Orders: CollectionConfig = {
  slug: 'orders',
  admin: {
    useAsTitle: 'orderNumber',
    defaultColumns: ['orderNumber', 'customerName', 'customerEmail', 'status', 'total', 'createdAt'],
    description: 'Órdenes y compras de clientes',
  },
  fields: [
    {
      name: 'orderNumber',
      label: 'Número de orden',
      type: 'text',
      admin: { readOnly: true },
    },
    {
      name: 'customerName',
      label: 'Nombre del cliente',
      type: 'text',
      required: true,
    },
    {
      name: 'customerEmail',
      label: 'Email del cliente',
      type: 'email',
      required: true,
    },
    {
      name: 'piece',
      label: 'Pieza',
      type: 'relationship',
      relationTo: 'pieces',
    },
    {
      name: 'pieceTitle',
      label: 'Nombre de la pieza',
      type: 'text',
      admin: { readOnly: true },
    },
    {
      name: 'total',
      label: 'Total (USD)',
      type: 'number',
      admin: { readOnly: true },
    },
    {
      name: 'shippingCost',
      label: 'Costo de envío',
      type: 'number',
      defaultValue: 5,
    },
    {
      name: 'shippingAddress',
      label: 'Dirección de envío',
      type: 'group',
      fields: [
        { name: 'line1', label: 'Dirección', type: 'text' },
        { name: 'line2', label: 'Apt / Suite', type: 'text' },
        { name: 'city', label: 'Ciudad', type: 'text' },
        { name: 'state', label: 'Estado', type: 'text' },
        { name: 'zip', label: 'Código postal', type: 'text' },
      ],
    },
    {
      name: 'status',
      label: 'Estado de la orden',
      type: 'select',
      defaultValue: 'pending',
      options: [
        { label: 'Pendiente', value: 'pending' },
        { label: 'Pagada', value: 'paid' },
        { label: 'Enviada', value: 'shipped' },
        { label: 'Entregada', value: 'delivered' },
        { label: 'Cancelada', value: 'cancelled' },
      ],
    },
    {
      name: 'trackingNumber',
      label: 'Número de rastreo',
      type: 'text',
    },
    {
      name: 'stripeSessionId',
      label: 'Stripe Session ID',
      type: 'text',
      admin: { readOnly: true },
    },
    {
      name: 'stripePaymentIntentId',
      label: 'Stripe Payment Intent ID',
      type: 'text',
      admin: { readOnly: true },
    },
    {
      name: 'notes',
      label: 'Notas internas',
      type: 'textarea',
    },
  ],
  timestamps: true,
}
