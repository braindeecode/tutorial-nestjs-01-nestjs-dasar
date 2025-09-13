// export class CreateBookDto {
//   readonly title: string;
//   readonly author: string;
//   readonly price: string;
//   readonly tags: string[];
// }

import z from 'zod';

export const createBookSchema = z.object({
  title: z.string(),
  author: z.string(),
  price: z.number(),
  tags: z.array(z.string()).default([]),
});

export type CreateBookDto = z.infer<typeof createBookSchema>;
