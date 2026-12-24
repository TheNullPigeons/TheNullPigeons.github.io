import React from 'react';
import { useLocation } from 'react-router-dom';

const BASE_URL = 'https://thenullpigeons.org';
const DEFAULT_TITLE = 'TheNullPigeons - Offensive Security Lab & Nihil CLI';
const DEFAULT_DESC = 'Professional offensive lab environment for security professionals.';

type MetaConfig = { title: string; description: string };

const ROUTE_META: Array<{ match: (p: string) => boolean; meta: MetaConfig }> = [
  { match: (p) => p === '/', meta: { title: DEFAULT_TITLE, description: DEFAULT_DESC } },
  { match: (p) => p.startsWith('/docs/installation'), meta: { title: 'TheNullPigeons - Installation', description: 'Install nihil quickly and start your first offensive containers.' } },
  { match: (p) => p === '/docs/usage', meta: { title: 'TheNullPigeons - CLI Commands', description: 'Complete reference for nihil CLI commands and workflows.' } },
  { match: (p) => p === '/docs/completion', meta: { title: 'TheNullPigeons - Shell Completion', description: 'Enable shell autocompletion for nihil commands.' } },
  { match: (p) => p === '/docs/history', meta: { title: 'TheNullPigeons - Command History', description: 'Understand and manage nihil command history files.' } },
  { match: (p) => p === '/docs/images', meta: { title: 'TheNullPigeons - Images', description: 'Compare nihil images and pick the best stack for your engagement.' } },
  { match: (p) => p === '/docs/mcp', meta: { title: 'TheNullPigeons - nihil-mcp', description: 'Model Context Protocol server that lets an AI assistant manage Nihil containers and run tooling via natural-language requests.' } },
  { match: (p) => p === '/docs/tools', meta: { title: 'TheNullPigeons - Tools', description: 'Browse all offensive security tools included in nihil images by category and image variant.' } },
  { match: (p) => p === '/docs/resources', meta: { title: 'TheNullPigeons - Resources', description: 'Versioned shared resource catalog for nihil. Scripts, payloads, binaries, and wordlists mounted in every container.' } },
  { match: (p) => p === '/docs/resources/catalog', meta: { title: 'TheNullPigeons - Resource Catalog', description: 'Browse all nihil-resources entries: webshells, Windows binaries, Linux helpers, AD scripts, and wordlists.' } },
  { match: (p) => p === '/docs/tui', meta: { title: 'TheNullPigeons - Terminal UI', description: 'nht: manage nihil containers and images from a terminal interface, with logs, stats, VPN and hosts.' } },
  { match: (p) => p === '/docs/nihil-ntp', meta: { title: 'TheNullPigeons - nihil-ntp', description: 'Synchronize container time with a domain controller for reliable Kerberos authentication.' } },
  { match: (p) => p === '/docs/nihil-db', meta: { title: 'TheNullPigeons - nihil-db', description: 'Store hosts, services and notes from nmap, NetExec, BloodHound and more, per engagement workspace.' } },
  { match: (p) => p === '/docs/nihil-history', meta: { title: 'TheNullPigeons - nihil-history', description: 'Track credentials, hosts, and access links across engagements.' } },
  { match: (p) => p === '/docs/architecture', meta: { title: 'TheNullPigeons - Architecture', description: 'Understand how nihil CLI, Docker manager, and image pipeline fit together.' } },
  { match: (p) => p === '/docs/configuration', meta: { title: 'TheNullPigeons - Configuration', description: 'Configure nihil paths, resources, env variables, and command history.' } },
  { match: (p) => p === '/docs/network-vpn', meta: { title: 'TheNullPigeons - Network & VPN', description: 'Network modes (host, docker, nat, disabled) and OpenVPN routing for nihil containers.' } },
  { match: (p) => p === '/docs/service', meta: { title: 'TheNullPigeons - Services', description: 'Understand session services in nihil, including Desktop Browser UI and port behavior.' } },
  { match: (p) => p === '/docs/contributing', meta: { title: 'TheNullPigeons - Contributing', description: 'Report bugs, request tools, and contribute to the nihil ecosystem.' } },
  { match: (p) => p === '/docs/faq', meta: { title: 'TheNullPigeons - FAQ', description: 'Answers to frequent questions about nihil setup and usage.' } },
  { match: (p) => p === '/docs/about', meta: { title: 'TheNullPigeons - About', description: 'Why nihil was built and how the project is structured.' } },
  { match: (p) => p.startsWith('/blog'), meta: { title: 'TheNullPigeons - Blog', description: 'News, release notes, and practical offensive workflow updates.' } },
  { match: (p) => p === '/community', meta: { title: 'TheNullPigeons - Community', description: 'Join discussions, share feedback, and follow project updates.' } },
  { match: (p) => p === '/pricing', meta: { title: 'TheNullPigeons - Pricing', description: 'Project support options for individuals and teams.' } },
  { match: (p) => p === '/source-code', meta: { title: 'TheNullPigeons - Source Code', description: 'Browse repositories behind nihil and nihil-images.' } },
];

function setMetaByName(name: string, content: string) {
  let node = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
  if (!node) {
    node = document.createElement('meta');
    node.setAttribute('name', name);
    document.head.appendChild(node);
  }
  node.setAttribute('content', content);
}

function setMetaByProperty(property: string, content: string) {
  let node = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement | null;
  if (!node) {
    node = document.createElement('meta');
    node.setAttribute('property', property);
    document.head.appendChild(node);
  }
  node.setAttribute('content', content);
}

export const SeoMeta: React.FC = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    const meta = ROUTE_META.find((r) => r.match(pathname))?.meta ?? {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESC,
    };
    const absoluteUrl = `${BASE_URL}${pathname}`;

    document.title = meta.title;
    setMetaByName('description', meta.description);

    setMetaByProperty('og:type', 'website');
    setMetaByProperty('og:site_name', 'TheNullPigeons');
    setMetaByProperty('og:title', meta.title);
    setMetaByProperty('og:description', meta.description);
    setMetaByProperty('og:url', absoluteUrl);

    setMetaByName('twitter:card', 'summary_large_image');
    setMetaByName('twitter:title', meta.title);
    setMetaByName('twitter:description', meta.description);
  }, [pathname]);

  return null;
};
