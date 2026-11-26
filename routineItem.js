import {defineType, defineField} from 'sanity'

export const routineItem = defineType({
  name: 'routineItem',
  title: 'Routine Item',
  type: 'document',
  fields: [
    defineField({name: 'productName', title: 'Product Name', type: 'string', validation: (r) => r.required()}),
    defineField({name: 'brand', title: 'Brand', type: 'string'}),
    defineField({
      name: 'routineTime',
      title: 'Routine Time',
      type: 'string',
      options: {
        list: [
          {title: 'Morning (AM)', value: 'AM'},
          {title: 'Night (PM)', value: 'PM'},
          {title: 'Both', value: 'Both'},
        ],
        layout: 'radio',
      },
      initialValue: 'AM',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'stepOrder',
      title: 'Step Order',
      description: '1 = Cleanser, 2 = Treatment, 3 = Moisturizer, 4 = Sunscreen',
      type: 'number',
      validation: (r) => r.required().integer().min(1).max(10),
    }),
    defineField({
      name: 'concerns',
      title: 'Skin Concerns',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
    }),
    defineField({name: 'usageNotes', title: 'Usage Notes', type: 'text', rows: 3}),
    defineField({name: 'productImage', title: 'Product Image', type: 'image', options: {hotspot: true}}),
    defineField({
      name: 'isActive',
      title: 'Active',
      description: 'Turn off to hide this product from the website without deleting it.',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: {title: 'productName', subtitle: 'brand', media: 'productImage'},
  },
})
