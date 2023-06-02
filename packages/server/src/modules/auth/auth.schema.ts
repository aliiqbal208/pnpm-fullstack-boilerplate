export const signUpSchema = {
    body: {
        type: "object",
        required: ['email', "password"],
        properties: {
            email: { type: 'string' },
            password: { type: 'string' },
            orgId: { type: 'number' },
            teamId: { type: 'number' },
        }
    },
};