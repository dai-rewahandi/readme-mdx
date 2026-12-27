import type { PageServerLoad } from './$types';

export interface GitHubRepo {
	name: string;
	html_url: string;
	updated_at: string;
}

export const load: PageServerLoad = async ({ fetch }) => {
	try {
		const res = await fetch('https://api.github.com/users/dai-rewahandi/repos', {
			headers: {
				Accept: 'application/vnd.github+json',
				'User-Agent': 'dai-rewahandi-portfolio'
			}
		});

		if (!res.ok) {
			return { repo: [] as GitHubRepo[], error: 'Gagal memuat daftar repositori dari GitHub.' };
		}

		const data: unknown = await res.json();
		if (!Array.isArray(data)) {
			return { repo: [] as GitHubRepo[], error: 'Format respons GitHub tidak valid.' };
		}

		const repo: GitHubRepo[] = data.map((item) => ({
			name: String(item.name),
			html_url: String(item.html_url),
			updated_at: String(item.updated_at)
		}));

		return { repo, error: null };
	} catch {
		return { repo: [] as GitHubRepo[], error: 'Tidak dapat terhubung ke GitHub API saat ini.' };
	}
};
