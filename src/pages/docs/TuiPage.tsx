import React from 'react';
import { SectionToc } from '../../components/SectionToc';
import { Callout, TldrBlock } from '../../components/DocsBlocks';

const Shot: React.FC<{ src: string; alt: string; caption: string }> = ({ src, alt, caption }) => (
  <figure className="space-y-2">
    <a href={src} target="_blank" rel="noreferrer" className="block overflow-hidden border border-slate-700 hover:border-cyan-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400" aria-label={`Open the screenshot at full size: ${caption}`}>
      <img src={src} alt={alt} width={1500} height={714} loading="lazy" className="block w-full h-auto" />
    </a>
    <figcaption className="text-xs text-slate-400">{caption} Click to view at full size.</figcaption>
  </figure>
);

const KeyTable: React.FC<{ rows: [string, string][] }> = ({ rows }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-sm border-collapse">
      <thead>
        <tr className="border-b border-slate-700/80 text-slate-400">
          <th className="text-left py-2 pr-3">Key</th>
          <th className="text-left py-2">Action</th>
        </tr>
      </thead>
      <tbody className="text-slate-300">
        {rows.map(([key, action]) => (
          <tr key={key} className="border-b border-slate-800/50">
            <td className="py-2 pr-3 font-mono text-amber-300 text-xs whitespace-nowrap">{key}</td>
            <td className="py-2 text-slate-400">{action}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const TuiPage: React.FC = () => {
  return (
    <div className="space-y-8 w-full">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
          Docs / <span className="text-amber-400">Terminal UI</span>
        </p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Terminal UI (nht)</h1>
        <p className="text-slate-400 text-sm md:text-base max-w-2xl">
          Manage containers and images from one screen: status, resource usage, logs, VPN, /etc/hosts and updates,
          without typing the commands.
        </p>
      </header>

      <div className="grid sm:grid-cols-[minmax(0,_1fr)_180px] gap-8 items-start">
        <div className="space-y-10 min-w-0">
          <section id="tldr">
            <TldrBlock
              items={[
                'Run nht (or nihil tui) to open it. Press ? for every key, q to quit.',
                'It runs the same nihil commands you would type: nothing it does is out of reach of the CLI.',
                'Actions that need no answer run in the background and print to the Activity panel (a).',
                'The shell, a new container with a shell and uninstall run in your terminal, then come back.',
              ]}
            />
          </section>

          <section id="views" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Views</h2>
            <p className="text-slate-400 text-sm">
              Switch views with <code>1</code>, <code>2</code> and <code>3</code>, or go through the tabs with{' '}
              <code>h</code> and <code>l</code>. The line at the top counts running and stopped containers and shows the
              actions still running with their duration.
            </p>
            <ul className="list-disc list-inside text-slate-400 text-sm space-y-1">
              <li><strong className="text-slate-200">Dashboard</strong>: running containers, images on disk, pending updates and system details.</li>
              <li><strong className="text-slate-200">Containers</strong>: every nihil container with its image, network, VPN, browser UI, live CPU and memory, and whether an update is available.</li>
              <li><strong className="text-slate-200">Images</strong>: installed and available variants, their size, which containers use them, and the tools each image ships (<code>t</code>).</li>
            </ul>
            <Shot
              src="/assets/docs/nht-containers.png"
              alt="nht Containers view listing four example containers with their status, image, network, VPN, browser UI port, CPU, memory and update state."
              caption="The Containers view, with example data."
            />
          </section>

          <section id="container-page" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Container page</h2>
            <p className="text-slate-400 text-sm">
              Press <code>Enter</code> on a container to open its page. The tabs scroll, so nothing is cut off:
            </p>
            <ul className="list-disc list-inside text-slate-400 text-sm space-y-1">
              <li><strong className="text-slate-200">Overview</strong>: image, dates, capabilities, workspace, network, ports, VPN and browser UI access. The browser UI password stays hidden until you press <code>p</code>; <code>b</code> copies it instead of printing it.</li>
              <li><strong className="text-slate-200">Environment</strong> and <strong className="text-slate-200">Mounts</strong>: secret-looking values are masked.</li>
              <li><strong className="text-slate-200">Logs</strong>: live, with a filter that highlights the matches.</li>
              <li><strong className="text-slate-200">Stats</strong>: CPU, memory, network and processes, with three minutes of history.</li>
              <li><strong className="text-slate-200">Hosts</strong>: add or remove <code>/etc/hosts</code> entries; they are kept across stop and start.</li>
              <li><strong className="text-slate-200">VPN</strong>: tunnel state and log, connect a session profile (<code>.ovpn</code> or WireGuard <code>.conf</code>), disconnect.</li>
            </ul>
            <Shot
              src="/assets/docs/nht-container-page.png"
              alt="nht container page for acme-ext: status header, action buttons, tabs, the Container and Network cards, and the Activity panel with the output of two commands."
              caption="A container page, with the output of two commands in the Activity panel."
            />
          </section>

          <section id="commands" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Run a command</h2>
            <p className="text-slate-400 text-sm">
              Press <code>:</code> on a running container, type the command and press <code>Enter</code>. The output
              shows in the Activity panel, on the container page as well as in the list.
            </p>
            <ul className="list-disc list-inside text-slate-400 text-sm space-y-1">
              <li>The command goes through the container's zsh. Aliases, pipes, redirections and globs work as in its shell.</li>
              <li>The container's prompt, the command and its output keep their colours, in the shades of the nht theme.</li>
              <li>Each command starts afresh. To run one from another folder, type <code>cd /tmp && ls</code>.</li>
              <li>Quote a target range such as <code>'10.0.0.[1-5]'</code>, or zsh reads it as a file pattern.</li>
            </ul>
            <Callout variant="warning" title="No keyboard input">
              Nothing can be typed to a running command. Most programs that ask for a password or a key stop by
              themselves, but an editor such as <code>vim</code> stays blocked and keeps nht from closing. Open a shell
              with <code>e</code> for those.
            </Callout>
          </section>

          <section id="keys" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Keys</h2>
            <h3 className="text-sm font-semibold text-slate-200">Move around</h3>
            <KeyTable
              rows={[
                ['j / k', 'Next / previous row, or scroll'],
                ['g / G', 'Top / bottom'],
                ['h / l', 'Previous / next view, or tab on a container page'],
                ['1 / 2 / 3', 'Dashboard / Containers / Images'],
                ['Tab', 'Move the focus'],
                ['Esc', 'Go back, or drop the selection, the filter, then the marks'],
              ]}
            />
            <h3 className="text-sm font-semibold text-slate-200">Containers (list or container page)</h3>
            <KeyTable
              rows={[
                ['Enter', 'Open the container page'],
                ['e', 'Shell (starts the container if needed), with tmux or zellij if configured'],
                ['s / r', 'Start or stop / restart'],
                ['u / U', 'Upgrade from the local image / pull the latest image first'],
                ['d / w', 'Remove (asks first, keeps the workspace) / remove and wipe the nihil workspace'],
                ['n', 'New container: name, image, preset, network, VPN, multiplexer, browser UI, extra options'],
                [':', 'Run one command in the container, output in Activity'],
                ['b / p', 'Open the browser UI and copy its password / show the password'],
                ['o', 'Open the workspace folder in your file manager'],
                ['Space', 'Mark or unmark the container, or the range selected with v. Then s r u U d w act on all marked ones'],
                ['v', 'Select a range with j and k, then mark it with Space or act on it directly'],
                ['/', 'Filter the list'],
              ]}
            />
            <h3 className="text-sm font-semibold text-slate-200">Images and everywhere</h3>
            <KeyTable
              rows={[
                ['i / x', 'Install or update the variant / uninstall it'],
                ['t', 'Browse and filter the tools in the image'],
                ['D', 'Run nihil doctor'],
                ['a', 'Show or hide the Activity panel'],
                ['R', 'Refresh and check the registry for image updates'],
                ['T', 'Light or dark theme, remembered in ~/.nihil/nht-theme'],
                ['?  /  q', 'All keys / quit'],
              ]}
            />
          </section>

          <section id="notes" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Good to know</h2>
            <Callout variant="note" title="Updates">
              The Update column reads <code>upgrade (u)</code> when your local image is newer than the container's, and{' '}
              <code>new image (U)</code> when the registry has a newer one. The registry is checked at start and on{' '}
              <code>R</code>, only if <code>updates.auto_check</code> is on.
            </Callout>
            <Callout variant="note" title="Small terminals">
              Below 110 columns the action buttons are hidden (the keys still work), the list drops
              the Network, Browser UI and Memory columns, and cards stack.
            </Callout>
            <Callout variant="warning" title="Container output is filtered">
              Logs, hostnames and command output come from the container. nht strips terminal control sequences from
              them, so a container cannot write to your clipboard or retitle your terminal through the interface. Only
              colours and text styles are kept, and only in the Activity panel.
            </Callout>
          </section>
        </div>

        <SectionToc
          items={[
            { id: 'tldr', label: 'TL;DR' },
            { id: 'views', label: 'Views' },
            { id: 'container-page', label: 'Container page' },
            { id: 'commands', label: 'Run a command' },
            { id: 'keys', label: 'Keys' },
            { id: 'notes', label: 'Good to know' },
          ]}
        />
      </div>
    </div>
  );
};
