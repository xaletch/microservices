declare global {
	namespace Express {
		interface Request {
			user?: { id: string };
			cookies: { refresh_token?: string };
		}
	}
}

export {};
