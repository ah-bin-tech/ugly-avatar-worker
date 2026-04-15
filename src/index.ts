import { GenerateUglyAvatar } from 'ugly-avatar';

const uglyAvatar = new GenerateUglyAvatar();

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const svg = uglyAvatar.generateFace();
		const response = new Response(svg);
		response.headers.set('Content-Type', 'image/svg+xml');
		return response;
	},
} satisfies ExportedHandler<Env>;
