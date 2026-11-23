import { z } from 'zod';
export const schemas = {
  pages: {
    home: z.object({
      "hero": z.object({
        "tagline": z.string(),
        "eyebrow": z.string()
      }),
      "featuredLabel": z.string(),
      "brandMoment": z.object({
        "eyebrow": z.string(),
        "headline": z.string()
      }),
      "personalization": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "body1": z.string(),
        "body2": z.string(),
        "cta": z.string()
      }),
      "sustainability": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "body1": z.string(),
        "body2": z.string(),
        "guarantee": z.object({
          "label": z.string(),
          "text": z.string(),
          "note": z.string()
        })
      }),
      "values": z.array(z.object({
        "number": z.string(),
        "title": z.string(),
        "body": z.string(),
        "id": z.string()
      })),
      "valuesHeading": z.string(),
      "exploreCollection": z.string(),
      "createYours": z.string(),
      "createYoursDesc": z.string(),
      "shopNow": z.string(),
      "selectedWorks": z.string(),
      "viewProduct": z.string()
    }),
    products: z.object({
      "title": z.string(),
      "subtitle": z.string()
    }),
    product: z.object({
      "title": z.string()
    }),
    about: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "subheading": z.string()
      }),
      "story": z.object({
        "heading": z.string(),
        "body": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        }))
      }),
      "values": z.array(z.object({
        "id": z.string(),
        "title": z.string(),
        "body": z.string()
      })),
      "philosophy": z.object({
        "heading": z.string(),
        "body": z.array(z.object({
          "id": z.string(),
          "text": z.string()
        }))
      }),
      "cta": z.object({
        "text": z.string(),
        "link": z.string()
      })
    })
  }
};
export type Schemas = typeof schemas;