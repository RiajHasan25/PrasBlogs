const { z } = require('zod');


const postParamsSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase() 
    .min(1, 'Post slug is required.')
    .max(200, 'Post slug cannot exceed 200 characters.'),
});


module.exports = {
  postParamsSchema,
};
