import { defineCollection, z } from "astro:content";

export const collections = {
  recipes: defineCollection({
    type: "content",
    schema: z.object({
      title: z.string(),
      description: z.string(),
      prepTime: z.number(),
      cookTime: z.number(),
      servings: z.number(),
      cuisine: z.string(),
      ingredients: z.array(
        z.object({
          name: z.string(),
          amount: z.number(),
          unit: z.string()
        })
      )
    })
  })
};
