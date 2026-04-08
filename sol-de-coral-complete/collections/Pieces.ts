import type { CollectionConfig } from 'payload'

export const Pieces: CollectionConfig = {
  slug: 'pieces',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'price', 'status', 'availableQuantity'],
    listSearchableFields: ['title', 'category'],
    description: 'Administra todas las piezas de Sol De Coral',
  },
  fields: [
    { name: 'title', label: 'Nombre de la pieza', type: 'text', required: true },
    { name: 'slug', label: 'Slug (URL)', type: 'text' },
    {
      name: 'category', label: 'Categoría', type: 'select',
      options: [
        { label: 'Arm Cuffs', value: 'arm-cuffs' },
        { label: 'Brazaletes', value: 'brazaletes' },
        { label: 'Hair Twists', value: 'hair-twists' },
        { label: 'Hair Pins', value: 'hair-pins' },
        { label: 'Braid Twists', value: 'braid-twists' },
        { label: 'Collares', value: 'collares' },
        { label: 'Pulseras', value: 'pulseras' },
        { label: 'Sortijas', value: 'sortijas' },
      ],
    },
    { name: 'price', label: 'Precio (USD)', type: 'number', required: true },
    { name: 'shortDescription', label: 'Descripción corta', type: 'text' },
    { name: 'description', label: 'Descripción completa', type: 'textarea' },
    { name: 'material', label: 'Materiales', type: 'text' },
    {
      name: 'fit', label: 'Ajuste', type: 'select', defaultValue: 'na',
      options: [
        { label: 'Standard', value: 'standard' },
        { label: 'Small Fit', value: 'small' },
        { label: 'N/A', value: 'na' },
      ],
    },
    { name: 'mainImage', label: 'Imagen principal', type: 'upload', relationTo: 'media' },
    {
      name: 'gallery', label: 'Galería', type: 'array',
      fields: [{ name: 'image', type: 'upload', relationTo: 'media' }],
    },
    {
      name: 'status', label: 'Estado', type: 'select', defaultValue: 'draft',
      options: [
        { label: 'Borrador', value: 'draft' },
        { label: 'Disponible', value: 'available' },
        { label: 'Vendida', value: 'sold' },
        { label: 'Agotada', value: 'sold-out' },
      ],
    },
    {
      name: 'inventoryType', label: 'Tipo de inventario', type: 'select', defaultValue: 'unique',
      options: [
        { label: 'Única (irrepetible)', value: 'unique' },
        { label: 'Edición limitada', value: 'limited' },
        { label: 'Repetible', value: 'repeatable' },
        { label: 'Por encargo', value: 'made_to_order' },
      ],
    },
    { name: 'totalQuantity', label: 'Cantidad total', type: 'number', defaultValue: 1 },
    { name: 'soldQuantity', label: 'Cantidad vendida', type: 'number', defaultValue: 0 },
    { name: 'availableQuantity', label: 'Disponibles (calculado)', type: 'number', admin: { readOnly: true } },
    { name: 'featured', label: 'Destacada', type: 'checkbox', defaultValue: false },
    { name: 'showOnHomepage', label: 'Mostrar en inicio', type: 'checkbox', defaultValue: false },
    { name: 'stripeProductId', label: 'Stripe Product ID', type: 'text', admin: { readOnly: true } },
  ],
  hooks: {
    beforeChange: [
      ({ data }) => {
        if (data.title && !data.slug) {
          data.slug = data.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '')
        }
        const total = Number(data.totalQuantity || 0)
        const sold = Number(data.soldQuantity || 0)
        const available = Math.max(total - sold, 0)
        data.availableQuantity = available
        if (available === 0 && data.inventoryType !== 'made_to_order' && data.status === 'available') {
          data.status = 'sold-out'
        }
        return data
      },
    ],
  },
}
