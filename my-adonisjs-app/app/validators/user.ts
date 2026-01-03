import vine from '@vinejs/vine'


export const createUserValidator = vine.compile(
    vine.object({
        full_name: vine.string().maxLength(255).optional(),
        email: vine.string().email().maxLength(254).trim(),
        user_name: vine.string().maxLength(255).optional(),
        password: vine.string().minLength(6).trim(),
        country: vine.string().optional(),
    })
)