import React from 'react';
import { SectionToc } from '../../components/SectionToc';
import { Callout, StepList, TldrBlock } from '../../components/DocsBlocks';

const Code: React.FC<{ children: string }> = ({ children }) => (
  <pre className="text-xs bg-slate-950 border border-slate-800 rounded-lg p-3 overflow-x-auto text-slate-200 font-mono">
    {children}
  </pre>
);

const Table: React.FC<{ head: string[]; rows: string[][] }> = ({ head, rows }) => (
  <div className="overflow-x-auto">
    <table className="w-full text-xs border-collapse">
      <thead>
        <tr className="border-b border-slate-700/80">
          {head.map((h) => (
            <th key={h} className="text-left py-1.5 pr-3 text-slate-500 font-medium">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody className="text-slate-300">
        {rows.map((row) => (
          <tr key={row[0]} className="border-b border-slate-800/40">
            <td className="py-1.5 pr-3 text-emerald-300 font-mono whitespace-nowrap">{row[0]}</td>
            {row.slice(1).map((cell, i) => (
              <td key={i} className="py-1.5 pr-3 text-slate-400">{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const NihilDbPage: React.FC = () => {
  return (
    <div className="space-y-8 w-full">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
          Docs / <span className="text-emerald-400">nihil-db</span>
        </p>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
          nihil-db
        </h1>
        <p className="text-slate-400 text-sm md:text-base max-w-2xl">
          A Metasploit-style database for scan results: hosts, services and notes, grouped in workspaces.
          Feed it from nmap, NetExec, BloodHound, Certipy, Nessus and ProjectDiscovery tools, then query it and pipe
          targets into the next tool. No PostgreSQL, no service to start: one SQLite file.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {['ndb', 'Workspaces', 'Scope', 'ndb nmap', '9 importers', 'Pipe-friendly', 'TUI'].map((badge) => (
            <span key={badge} className="text-[0.625rem] px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300/90 font-semibold tracking-wide">
              {badge}
            </span>
          ))}
        </div>
      </header>

      <div className="grid sm:grid-cols-[minmax(0,_1fr)_180px] gap-8 items-start">
        <div className="space-y-10 min-w-0">
          <section id="tldr">
            <TldrBlock
              items={[
                'One workspace per engagement: ndb workspace add acme.',
                'Set the scope first; ndb nmap then keeps out-of-scope addresses out of the scan.',
                'Scan with ndb nmap, then import nxc, BloodHound and the rest as you go.',
                'Query with -p, -S, --role, --since, --severity and pipe -f ips / targets / urls into other tools.',
                'nihil-history remembers who you are (creds); nihil-db remembers what is out there (hosts, ports, findings).',
              ]}
            />
          </section>

          <section id="why" className="space-y-3">
            <h2 className="text-xl font-semibold text-white">Why</h2>
            <p className="text-slate-400 text-sm">
              Scan output ends up in a dozen XML and JSON files across shells. Answering &ldquo;which hosts have 445
              open and no SMB signing?&rdquo; or &ldquo;what did the last scan find that is new?&rdquo; then means grepping
              all of them. nihil-db merges every source into one queryable inventory per engagement.
            </p>
          </section>

          <section id="features" className="space-y-3">
            <h2 className="text-xl font-semibold text-white">Features</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { title: 'ndb nmap', desc: 'Runs nmap and imports the result, like msf db_nmap; Ctrl-C still imports what was found' },
                { title: 'Scope', desc: 'In-scope networks and exclusions; ndb nmap adds --exclude and warns about targets outside it' },
                { title: 'Importers', desc: 'nmap, masscan, NetExec, BloodHound, Certipy, Nessus, Metasploit, naabu, httpx, nuclei' },
                { title: 'Console', desc: 'ndb alone opens a prompt with the workspace in it, Tab completion and history' },
                { title: 'Notes and findings', desc: 'ndb notes keeps every tool output; ndb findings, next to it, only vulnerabilities and your own notes' },
                { title: 'Tags', desc: 'smb-signing-off, laps-off, esc8... set by imports: ndb hosts --tag smb-signing-off -f ips' },
                { title: 'Roles and owned', desc: 'DC, ADCS and MSSQL set by imports, like nihil-history roles; mark the hosts you own' },
                { title: 'Pipe-friendly', desc: 'ips, targets, urls, etchosts, csv and json output; errors go to stderr' },
                { title: '/etc/hosts', desc: 'A managed block with every known name, FQDN first, updated in place' },
                { title: 'Teamwork', desc: 'A shared database with one workspace per teammate, or export and merge JSON' },
                { title: 'TUI', desc: 'Hosts, services, findings, notes and a drawn map of the domains, with the same keys as nihil-history' },
              ].map((f) => (
                <div key={f.title} className="p-3 rounded-xl bg-gradient-to-r from-emerald-500/5 to-transparent border border-emerald-500/20 hover:border-emerald-500/35 transition-colors">
                  <p className="text-sm font-medium text-emerald-300">{f.title}</p>
                  <p className="text-xs text-slate-400 mt-1">{f.desc}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="quickstart" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Quick start</h2>
            <p className="text-slate-400 text-sm">
              nihil-db is included in Nihil images as <code>ndb</code>. Run these commands inside a container.
            </p>
            <StepList
              steps={[
                { title: 'Create a workspace', detail: 'ndb workspace add acme creates it and makes it active.' },
                { title: 'Set the scope', detail: 'ndb scope add with the networks you may touch, -x for exclusions.' },
                { title: 'Scan', detail: 'ndb nmap takes ordinary nmap arguments and imports the XML when nmap exits.' },
                { title: 'Import the rest', detail: 'ndb import nxc, ndb import bloodhound, and the other importers as results come in.' },
                { title: 'Query and pipe', detail: 'ndb hosts, ndb services, ndb notes with filters and -f for other tools.' },
              ]}
            />
            <Code>{`ndb workspace add acme
ndb scope add 10.0.0.0/16
ndb scope add -x 10.0.9.0/24

ndb nmap -sC -sV 10.0.0.0/24
ndb import nxc
ndb import bloodhound 20261222_BloodHound.zip

ndb hosts --role DC
ndb services -p 445 -f targets > smb.txt
ndb host show 10.0.0.5`}</Code>
            <Callout variant="tip" title="Operational habit">
              Import every scan as soon as it finishes, then run <code>ndb services --since 2h</code> to see only what is new.
            </Callout>
          </section>

          <section id="workspaces" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Workspaces</h2>
            <p className="text-slate-400 text-sm">
              Each workspace holds its own hosts, services, notes and scope. A <code>default</code> workspace exists
              on first use; create a named one per engagement.
            </p>
            <Code>{`ndb workspace                 # list (the active one is marked)
ndb workspace add acme        # create and switch
ndb workspace use acme
ndb workspace rename acme acme-2026
ndb workspace rm old-test     # deletes its hosts, services and notes
ndb status                    # active workspace and record counts`}</Code>
            <p className="text-slate-400 text-sm">
              <code>NIHIL_DB_WORKSPACE</code> overrides the active workspace for one shell, without changing it for
              anyone else sharing the database.
            </p>
          </section>

          <section id="scope" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Scope</h2>
            <p className="text-slate-400 text-sm">
              A host is in scope when it is inside an included network and outside every exclusion. With only
              exclusions defined, everything else is in scope.
            </p>
            <Code>{`ndb scope add 10.0.0.0/16 10.1.0.5
ndb scope add -x 10.0.9.0/24      # exclusion
ndb scope list
ndb scope rm 10.1.0.5

ndb hosts --in-scope              # or --out-of-scope
ndb report                        # in-scope hosts only when a scope is set`}</Code>
          </section>

          <section id="nmap" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">ndb nmap</h2>
            <p className="text-slate-400 text-sm">
              Every argument goes to nmap. nihil-db writes the XML to a temporary file (or uses your own
              <code>-oX</code> / <code>-oA</code>) and imports it when nmap exits, even after Ctrl-C.
            </p>
            <Code>{`ndb nmap -sC -sV -p- 10.0.0.0/24
ndb nmap -sU --top-ports 50 10.0.0.5
ndb nmap -sV -iL targets.txt -oA scans/full   # keeps your own output files`}</Code>
            <ul className="list-disc list-inside text-sm text-slate-400 space-y-1">
              <li>Scope exclusions are passed as <code>--exclude</code>, unless you give your own (you get a warning listing them).</li>
              <li>Targets are checked against the scope: CIDRs, nmap ranges such as <code>10.0.1-3.*</code>, host names (resolved first) and <code>-iL</code> files. A target outside it, or a name that does not resolve, gets a warning.</li>
              <li>Open ports become services; NSE output becomes <code>nmap.&lt;script&gt;</code> notes.</li>
              <li>A closed port or a down host only updates records that already exist. With <code>-Pn</code>, a target with nothing open is not added.</li>
            </ul>
          </section>

          <section id="imports" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Importers</h2>
            <Table
              head={['Command', 'Input', 'What it records']}
              rows={[
                ['ndb import nmap', 'nmap or masscan -oX; - reads stdin', 'Hosts, names, OS, services, NSE output as notes'],
                ['ndb import nxc', 'nxc workspace (default: the active one, NXC_PATH honored)', 'Hosts NetExec reached per protocol, flags such as SMB signing as nxc.<proto> notes'],
                ['ndb import bloodhound', 'Collector zip, directory or JSON files', 'Per host: delegation, RBCD, LAPS, sessions, admins, RDP/WinRM/DCOM users, end-of-life or stale; per DC: domain facts'],
                ['ndb import certipy', 'certipy find -json (*_Certipy.json)', 'Each CA and its enabled, vulnerable templates (ESC1...) as certipy notes on the CA host, ADCS role'],
                ['ndb import nessus', '.nessus (v2)', 'Hosts, open ports, Low+ findings as nessus.<plugin-id> notes'],
                ['ndb import msf', 'Metasploit db_export -f xml', 'Hosts, services, vulns as msf.<name> notes'],
                ['ndb import naabu', 'naabu -json', 'Open ports'],
                ['ndb import httpx', 'httpx -json', 'Web services, with status, title, server and tech as a note'],
                ['ndb import nuclei', 'nuclei -jsonl', 'Findings as nuclei.<template-id> notes'],
                ['ndb import json', 'A teammate\'s ndb export', 'Everything, merged into the active workspace'],
              ]}
            />
            <p className="text-slate-400 text-sm">
              Imports merge: a host seen again keeps its earlier names and gains the new ones, and a re-imported
              note is not duplicated. NetExec databases are opened read-only.
            </p>
            <h3 className="text-base font-medium text-white mt-6">BloodHound</h3>
            <p className="text-slate-400 text-sm">
              Works with SharpHound, bloodhound-python, RustHound-CE and BashHound-CE output. BloodHound knows
              computers by name only: each one is matched to a host already known under that name, or resolved
              through DNS (<code>--no-resolve</code> to skip). Import nmap or nxc results first so names are known.
            </p>
            <div className="space-y-1 text-xs text-slate-400">
              <p><span className="text-slate-300 font-medium">bloodhound (each host):</span> OS (flagged when end of life), DC, unconstrained, constrained and resource-based delegation, LAPS, sessions, local admins, RDP, WinRM and DCOM users, stale computers (no domain logon for 90 days before the collection), and which accounts nhi holds credentials for can reach the host (local admin, RDP, WinRM, DCOM or RBCD, nested groups included).</p>
              <p><span className="text-slate-300 font-medium">bloodhound.domain (each DC):</span> functional level, machine account quota, trusts and SID filtering, kerberoastable and AS-REP roastable accounts, users with unconstrained delegation, accounts without a required password, admins whose password never expires, SID history, descriptions that look like passwords, and computers with no address (often accounts added for RBCD).</p>
            </div>
            <p className="text-slate-400 text-sm">
              Local groups are matched by their well-known RID, so localized Windows (Administrateurs) works.
              Group memberships only appear when the collector gathered them (SharpHound with session or local group collection);
              an LDAP-only collection gives the domain facts and delegation, not who can log on where.
              Reading local group members needs an account with admin rights on the target.
              <code>ndb host show</code> and the TUI open each host with what nhi credentials reach it: what nxc
              confirmed in nihil-history (read live), the machine's local accounts, and the BloodHound rights above.
              Only usernames, domains and access flags are read, never secrets; re-import BloodHound after adding
              credentials to nhi to refresh its part.
            </p>
            <Code>{`rusthound-ce -d $DOMAIN -u "$USER@$DOMAIN" -p "$PASSWORD" -i $DC_IP -c All -z
ndb import bloodhound *_rusthound-ce.zip
ndb hosts --tag unconstrained
ndb notes -t bloodhound -S "password in description"
ndb host show 10.1.10.11          # access with nhi credentials first`}</Code>
            <h3 className="text-base font-medium text-white mt-6">AD CS (Certipy)</h3>
            <p className="text-slate-400 text-sm">
              Certipy judges each template from the account that ran the query, so run it with the account you
              are testing with. A CA is matched to a host by its DNS name, like BloodHound computers.
            </p>
            <Code>{`certipy find -u "$USER@$DOMAIN" -p "$PASSWORD" -dc-ip $DC_IP -json -output adcs
ndb import certipy adcs_Certipy.json
ndb notes -t certipy.template`}</Code>
          </section>

          <section id="query" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Query and pipe</h2>
            <Code>{`ndb hosts -S dc01                 # IP, name, OS or note
ndb hosts --role DC --up
ndb services -p 22,445,8000-8100
ndb services -S apache            # name or banner
ndb services -a                   # also closed and filtered
ndb notes                         # every note: NSE, nxc, BloodHound, findings, yours
ndb findings                      # only vulnerabilities from low up and your own notes
ndb notes -t smb2-security-mode
ndb notes -H 10.0.0.5 -p 443
ndb hosts --tag smb-signing-off -f ips > relay.txt
ndb tags                          # every tag with its number of hosts
ndb search jenkins                # hosts, services and notes at once
ndb host show 10.0.0.5            # everything about one host
ndb services --since 2h           # first seen in the last 2 hours (30m, 1d...)
ndb notes --severity high         # high and critical findings
ndb services --not-seen 2h        # not found again by an import in 2 hours: gone since a rescan
ndb hosts --owned`}</Code>
            <p className="text-slate-400 text-sm">
              Severities are info, low, medium, high and critical: nuclei and Nessus bring theirs, Certipy marks
              vulnerable CAs and templates high, and <code>ndb note add --severity</code> sets one by hand.
              Every import bumps the last time it saw a service or note; to retest, rescan and list
              <code>--not-seen</code>. Nothing is deleted, and JSON and CSV carry <code>last_seen</code>.
              <code>ndb findings</code> takes the same filters as <code>ndb notes</code> and shows one line per finding;
              JSON, CSV and <code>host show</code> carry the whole text.
            </p>
            <Table
              head={['Tag', 'Set by']}
              rows={[
                ['smb-signing-off', 'nxc smb, nmap smb2-security-mode'],
                ['smbv1, spooler, zerologon, petitpotam', 'nxc smb'],
                ['ldap-signing-off, ldap-channel-binding-off', 'nxc ldap'],
                ['rdp-nla-off', 'nxc rdp'],
                ['laps-off, unconstrained, constrained-delegation, rbcd, eol, stale', 'BloodHound (laps-off and unconstrained skip DCs)'],
                ['esc1, esc8...', 'Certipy, on the CA server'],
              ]}
            />
            <p className="text-slate-400 text-sm">
              Each tool owns its tags: when a rescan finds the condition gone, that tool's tag comes off, and
              another tool's stays. Several <code>--tag</code> values keep hosts with all of them.
            </p>
            <Table
              head={['-f', 'Output', 'Example']}
              rows={[
                ['table', 'Rich table (default)', ''],
                ['ips', 'One IP per line', 'ndb hosts --role DC -f ips'],
                ['targets', 'ip:port per line', 'ndb services -p 445 -f targets'],
                ['urls', 'http(s) URLs of web services', 'ndb services -f urls | httpx'],
                ['etchosts', '/etc/hosts lines', 'ndb hosts -f etchosts'],
                ['csv', 'CSV with a header', 'ndb services -f csv > services.csv'],
                ['json', 'JSON array', 'ndb hosts -f json | jq'],
              ]}
            />
            <p className="text-slate-400 text-sm">Messages and errors go to stderr, so redirected output only ever holds results.</p>
          </section>

          <section id="manual" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Hosts, services, notes and roles by hand</h2>
            <Code>{`ndb host add 10.0.0.5 -n dc01.corp.local --os "Windows Server 2022" -r DC
ndb host add 10.0.0.5 -n dc01.corp.local --replace   # names accumulate; --replace drops a wrong one
ndb service add 10.0.0.5 8443 -n https -b "Jetty 9.4"
ndb note add 10.0.0.5 "default creds on the iDRAC" -p 443 --severity high
ndb host owned 10.0.0.5                                 # compromised (--no takes the mark off)
ndb host tag 10.0.0.5 vpn-gw,priority                   # your own tags (--rm takes any tag off)
ndb note rm 12
ndb host rm 10.0.0.9                                    # with its services and notes`}</Code>
            <p className="text-slate-400 text-sm">
              Roles use the same upper-case, comma-separated form as nihil-history. Imports set
              <code>DC</code> (Kerberos or LDAP open, nxc, BloodHound), <code>MSSQL</code> (open SQL Server port, nxc)
              and <code>ADCS</code> (BloodHound enterprise CA servers, Certipy CAs); <code>--role</code> adds your own.
            </p>
          </section>

          <section id="etchosts" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">/etc/hosts</h2>
            <p className="text-slate-400 text-sm">
              Kerberos needs names that resolve. <code>ndb etchosts</code> prints a block with every known name of
              every in-scope host, the FQDN first; <code>--apply</code> writes it between
              <code># nihil-db begin</code> and <code># nihil-db end</code>, replacing the previous block and leaving
              other lines untouched.
            </p>
            <Code>{`ndb etchosts              # print the block
ndb etchosts --apply      # update /etc/hosts in place (re-run after each import)
ndb etchosts --apply -a   # include out-of-scope hosts`}</Code>
            <p className="text-slate-400 text-sm">
              A domain controller also answers for its AD domain, so <code>winterfell.north.sevenkingdoms.local</code>
              is followed by <code>north.sevenkingdoms.local</code>, and never by the forest root.
            </p>
          </section>

          <section id="console" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Console</h2>
            <p className="text-slate-400 text-sm">
              <code>ndb</code> alone in a terminal (or <code>ndb console</code>) opens a prompt, msfconsole style:
              every command without the <code>ndb</code> prefix, the active workspace in the prompt, Tab completion
              of commands, options, host IPs and workspace names, and history kept across sessions.
              <code>!cmd</code> runs a shell command, <code>help hosts</code> shows a command's help, <code>exit</code> leaves.
              Piped or in a script, <code>ndb</code> alone still prints the help.
            </p>
            <Code>{`ndb
ndb(goad)> nmap -sV -sC 10.1.10.20
ndb(goad)> hosts --role DC
ndb(goad)> notes --severity high
ndb(goad)> host owned 10.1.10.12
ndb(goad)> workspace use client-x
ndb(client-x)> exit`}</Code>
          </section>

          <section id="tui" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">TUI</h2>
            <p className="text-slate-400 text-sm">
              <code>ndbt</code> opens the interface below your command, <code>ndbtf</code> in full screen
              (<code>ndb tui</code> also works). Five tabs: Hosts, Services, Findings, Notes and Map.
            </p>
            <p className="text-slate-400 text-sm">
              The Map tab draws the information system. Each AD forest is a tree of domain boxes, parent above
              child, with forest trusts as labelled lines; hosts without a domain sit below in subnet boxes. Every
              box counts its hosts, DCs, owned hosts and findings by severity, and its border takes the colour of the
              worst finding. Enter zooms into a domain or subnet down to one box per host (roles, findings, tags),
              then opens the host's details; Backspace zooms out. A domain past 100 hosts opens on its /24s first,
              and many /24s gather in /16s, so each level stays readable on thousands of hosts.
            </p>
            <Table
              head={['Key', 'Action']}
              rows={[
                ['1 to 5 or F1 to F5', 'Hosts, Services, Findings, Notes, Map'],
                ['h / l', 'Previous / next tab'],
                ['j / k, g / G', 'Move, jump to top / bottom'],
                ['Enter', 'Details: a host with its nhi access, services and notes, or a note in full; on the map, zoom in'],
                ['Arrows, Backspace', 'On the map: move between boxes, zoom out'],
                ['/', 'Fuzzy search in the active tab; Enter keeps it, Esc clears it'],
                ['y', 'Copy the IP or ip:port (OSC 52: works over SSH and in containers)'],
                ['d', 'Delete the row, after confirmation (not on the map)'],
                ['o', 'Mark the host owned, or take the mark off (Hosts tab and map)'],
                ['Ctrl+E', 'Switch workspace'],
                ['r', 'Reload from the database (after an import in another shell)'],
                ['?', 'Help'],
                ['q', 'Quit'],
              ]}
            />
          </section>

          <section id="teamwork" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Teamwork</h2>
            <p className="text-slate-400 text-sm">
              Containers on the same machine can share one database while keeping their own nihil workspace.
              nihil mounts <code>~/.nihil/my-resources</code> read-write into every container at
              <code>/opt/my-resources</code>: point <code>NIHIL_DB_HOME</code> there. Concurrent imports and
              first-run migrations are safe; reads never wait for an import.
            </p>
            <Code>{`nihil start alice -e NIHIL_DB_HOME=/opt/my-resources/nihil-db
nihil start bob   -e NIHIL_DB_HOME=/opt/my-resources/nihil-db

ndb workspace add acme     # once, in either container
ndb workspace use acme     # in each: what one imports, the other sees at once`}</Code>
            <p className="text-slate-400 text-sm">
              To keep each teammate's data apart in the same database, give each container its own ndb workspace
              with <code>NIHIL_DB_WORKSPACE</code>:
            </p>
            <Code>{`nihil start alice -e NIHIL_DB_HOME=/opt/my-resources/nihil-db -e NIHIL_DB_WORKSPACE=alice
nihil start bob   -e NIHIL_DB_HOME=/opt/my-resources/nihil-db -e NIHIL_DB_WORKSPACE=bob
ndb workspace add $NIHIL_DB_WORKSPACE   # in each container

NIHIL_DB_WORKSPACE=bob ndb hosts        # read a teammate's workspace`}</Code>
            <p className="text-slate-400 text-sm">
              Between machines, export and merge instead:
            </p>
            <Code>{`ndb export -o acme.json        # on one machine
ndb import json acme.json      # on the other: merged into the active workspace`}</Code>
            <Callout variant="warning" title="No network shares">
              SQLite locking is not reliable on NFS or SMB. Share the database directory only between containers
              on one host; use export and import across machines.
            </Callout>
          </section>

          <section id="report" className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Report</h2>
            <Code>{`ndb report -o acme.md     # Markdown: medium+ findings first, then hosts with their tags, services, findings
ndb report -a             # include out-of-scope hosts`}</Code>
          </section>

          <section id="storage" className="space-y-3">
            <h2 className="text-xl font-semibold text-white">Data storage</h2>
            <p className="text-slate-400 text-sm">
              The database is <code className="text-xs bg-slate-900 px-1 py-0.5 rounded border border-slate-700 font-mono">~/.nihil-db/nihil-db.db</code>,
              next to <code>config.json</code> (the active workspace). Nihil keeps <code>/root/.nihil-db</code> when a
              container is upgraded or restarted. Schema changes are migrated automatically.
            </p>
            <Table
              head={['Variable', 'Effect']}
              rows={[
                ['NIHIL_DB_HOME', 'Directory holding the database and config (shared disk, encrypted mount...)'],
                ['NIHIL_DB_WORKSPACE', 'Workspace for this shell only, overriding the active one'],
                ['NXC_PATH', 'NetExec home read by ndb import nxc (default ~/.nxc)'],
              ]}
            />
            <p className="text-slate-400 text-sm">
              If the home directory is not writable, storage falls back to <code>.nihil-db</code> in the current
              directory. To back up, copy the whole directory while no import is running.
            </p>
            <section id="troubleshooting" className="space-y-2">
              <h3 className="text-base font-semibold text-white">Troubleshooting</h3>
              <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
                <li><code>is not an nmap XML report</code>: import the <code>-oX</code> output, not the text or grepable one.</li>
                <li>BloodHound computers without an address (listed in the DC's bloodhound.domain note): import nmap or nxc results first, or make the DC resolve names (<code>ndb etchosts --apply</code>).</li>
                <li><code>ndb import nxc</code> finds nothing: check nxc&apos;s active workspace, or pass its directory: <code>ndb import nxc ~/.nxc/workspaces/acme</code>.</li>
                <li>Wrong host name kept from an earlier scan: <code>ndb host add IP -n NAMES --replace</code>.</li>
                <li>The TUI shows stale data after an import in another shell: press <code>r</code>.</li>
              </ul>
            </section>
          </section>
        </div>

        <SectionToc
          items={[
            { id: 'tldr', label: 'TL;DR' },
            { id: 'why', label: 'Why' },
            { id: 'features', label: 'Features' },
            { id: 'quickstart', label: 'Quick start' },
            { id: 'workspaces', label: 'Workspaces' },
            { id: 'scope', label: 'Scope' },
            { id: 'nmap', label: 'ndb nmap' },
            { id: 'imports', label: 'Importers' },
            { id: 'query', label: 'Query and pipe' },
            { id: 'manual', label: 'By hand and roles' },
            { id: 'etchosts', label: '/etc/hosts' },
            { id: 'console', label: 'Console' },
            { id: 'tui', label: 'TUI' },
            { id: 'teamwork', label: 'Teamwork' },
            { id: 'report', label: 'Report' },
            { id: 'storage', label: 'Data storage' },
            { id: 'troubleshooting', label: 'Troubleshooting' },
          ]}
        />
      </div>
    </div>
  );
};
