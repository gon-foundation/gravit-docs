// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://docs.gravitopennetwork.org',
	integrations: [
		starlight({
			title: 'Gravit Docs',
			favicon: '/favicon.png',
			description: 'Documentation for the open tools of the Gravit Open Network Foundation: verifier, API, receipts, Capability Gate, Graviteron, History Keeper, Gravit Path.',
			logo: { src: './src/assets/logo.webp', alt: 'Gravit' },
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/gon-foundation' },
				{ icon: 'x.com', label: 'X', href: 'https://x.com/gravitopnetwork' },
			],
			editLink: { baseUrl: 'https://github.com/gon-foundation/gravit-docs/edit/main/' },
			lastUpdated: true,
			customCss: ['./src/styles/gravit.css'],
			components: { SiteTitle: './src/components/SiteTitle.astro', Footer: './src/components/Footer.astro' },
			head: [
				// 5 Dec 2026: dark by default, like the other Gravit sites; the reader's own choice is kept.
				{ tag: 'script', content: "try{if(!localStorage.getItem('starlight-theme'))localStorage.setItem('starlight-theme','dark')}catch(e){}" },
			],
			sidebar: [
				{ label: 'Start here', items: ['start/first-check', 'start/get-key', 'start/plans'] },
				{ label: 'Verifier and API', items: ['verifier/how-it-decides', 'verifier/api', 'verifier/sdk', 'verifier/receipts'] },
				{ label: 'AI agents', items: ['agents/capability-gate'] },
				{ label: 'Tools', items: ['tools/graviteron', 'tools/history-keeper', 'tools/gravit-path'] },
				{ label: 'Standard and trust', items: ['standard/gevp', 'standard/repositories', 'standard/corrections'] },
			],
		}),
	],
});
