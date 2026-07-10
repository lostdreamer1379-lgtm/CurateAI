import { z } from 'zod';
import { isValidUrl } from '@utils/url';

export const NOTES_MAX_LENGTH = 280;

export const addToolSchema = z.object({
  url: z
    .string()
    .min(1, 'Paste a URL to get started.')
    .refine(isValidUrl, 'That doesn\u2019t look like a valid URL.'),
  categoryId: z.string().min(1, 'Choose a category.'),
  notes: z.string().max(NOTES_MAX_LENGTH, `Notes must be ${NOTES_MAX_LENGTH} characters or fewer.`),
});

export type AddToolFormValues = z.infer<typeof addToolSchema>;

export const createCategorySchema = z.object({
  name: z
    .string()
    .min(1, 'Give it a name.')
    .max(32, 'Keep it under 32 characters.'),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Pick a valid color.'),
});

export type CreateCategoryFormValues = z.infer<typeof createCategorySchema>;
