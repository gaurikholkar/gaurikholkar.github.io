import { defineCollection, z } from 'astro:content';

const postsCollection = defineCollection({
	// Type-check frontmatter using a schema
	schema: z.object({
		title: z.string(),
		description: z.string(),
		// Transform string to Date object
		pubDate: z
			.string()
			.or(z.date())
			.transform((val) => new Date(val)),
		updatedDate: z
			.string()
			.optional()
			.transform((str) => (str ? new Date(str) : undefined)),
		heroImage: z.string().optional(),
		tags: z.array(z.string())
	}),
});

export const collections = {
	posts: postsCollection,
};

// https://docs.astro.build/en/tutorials/add-content-collections/#create-a-collection-for-your-blog-posts