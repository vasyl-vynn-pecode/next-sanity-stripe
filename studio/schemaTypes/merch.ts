import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'merch',
  title: 'Merch',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'price',
      title: 'Price',
      description: 'Price in cents, e.g., 500 = $5.00',
      type: 'number',
    }),
    defineField({
      name: 'currency',
      title: 'Currency',
      description: "Keep this 'usd' for the purposes of this tutorial",
      type: 'string',
      initialValue: 'usd',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
  ],
})

