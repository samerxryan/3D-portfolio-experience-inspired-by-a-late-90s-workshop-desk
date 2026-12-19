import {ChangeDetectionStrategy, Component, input} from '@angular/core';

@Component({
  selector: 'app-project-preview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block w-full',
  },
  template: `
    <div
      class="relative aspect-[16/9] w-full overflow-hidden bg-[#0c1213] font-mono text-[#e8ecea] select-none"
      [attr.aria-label]="alt()"
      role="img"
    >
      <!-- Subtle blueprint grid background -->
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 opacity-30"
        style="background-image: linear-gradient(to right, rgba(25,168,160,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(25,168,160,0.18) 1px, transparent 1px); background-size: 24px 24px;"
      ></div>

      @switch (projectId()) {
        <!-- 1. ERP & CI/CD PIPELINE -->
        @case ('erp-cicd') {
          <div class="relative flex h-full w-full flex-col justify-between p-4 sm:p-5">
            <!-- Top terminal/editor bar -->
            <div class="flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-[#9eb2b0]">
              <div class="flex items-center gap-2">
                <span class="h-2 w-2 rounded-full bg-[#e05d1a]"></span>
                <span class="h-2 w-2 rounded-full bg-[#f0b44c]"></span>
                <span class="h-2 w-2 rounded-full bg-[#19a8a0]"></span>
                <span class="ml-1 font-semibold text-[#f2efe6]">gitlab-ci.yml · erp-pipeline</span>
              </div>
              <span class="border border-[#19a8a0]/50 bg-[#0b7a75]/25 px-1.5 py-0.5 text-[9px] text-[#7edcd6]">
                main · pipeline #042
              </span>
            </div>

            <!-- Pipeline stages flow -->
            <div class="my-auto grid grid-cols-5 items-center gap-1.5 sm:gap-2.5">
              <div class="border border-white/15 bg-[#121c1d] p-2 text-center">
                <div class="mx-auto mb-1 h-1.5 w-1.5 rounded-full bg-[#19a8a0]"></div>
                <p class="text-[9px] font-bold text-[#f2efe6] sm:text-[10px]">Build</p>
                <p class="mt-0.5 text-[8px] text-[#8ba09e]">Angular · .NET</p>
              </div>
              <div class="border border-white/15 bg-[#121c1d] p-2 text-center">
                <div class="mx-auto mb-1 h-1.5 w-1.5 rounded-full bg-[#19a8a0]"></div>
                <p class="text-[9px] font-bold text-[#f2efe6] sm:text-[10px]">Package</p>
                <p class="mt-0.5 text-[8px] text-[#8ba09e]">Docker Image</p>
              </div>
              <div class="border border-[#0b7a75] bg-[#0b7a75]/20 p-2 text-center">
                <div class="mx-auto mb-1 h-1.5 w-1.5 rounded-full bg-[#19a8a0]"></div>
                <p class="text-[9px] font-bold text-[#7edcd6] sm:text-[10px]">Provision</p>
                <p class="mt-0.5 text-[8px] text-[#b4d6d3]">Terraform IaC</p>
              </div>
              <div class="border border-white/15 bg-[#121c1d] p-2 text-center">
                <div class="mx-auto mb-1 h-1.5 w-1.5 rounded-full bg-[#19a8a0]"></div>
                <p class="text-[9px] font-bold text-[#f2efe6] sm:text-[10px]">Deploy</p>
                <p class="mt-0.5 text-[8px] text-[#8ba09e]">Kubernetes</p>
              </div>
              <div class="border border-[#e05d1a]/60 bg-[#e05d1a]/15 p-2 text-center">
                <div class="mx-auto mb-1 h-1.5 w-1.5 rounded-full bg-[#e05d1a]"></div>
                <p class="text-[9px] font-bold text-[#f6bc9c] sm:text-[10px]">Monitor</p>
                <p class="mt-0.5 text-[8px] text-[#d6b3a0]">Grafana</p>
              </div>
            </div>

            <!-- Bottom split: Architecture + Grafana panel -->
            <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-[1.2fr_1fr]">
              <div class="border border-white/12 bg-[#0f1718] p-2.5 text-[9px] leading-relaxed">
                <p class="text-[#7edcd6]"># erp-stack/docker-compose.yml</p>
                <p class="text-[#c5d1cf]"><span class="text-[#f0b44c]">services</span>: erp-web (Angular) → erp-api (.NET)</p>
                <p class="text-[#c5d1cf]"><span class="text-[#f0b44c]">iac</span>: terraform/ + k8s/manifests</p>
              </div>

              <div class="flex flex-col justify-between border border-white/12 bg-[#0f1718] p-2.5">
                <div class="flex items-center justify-between text-[8px] text-[#9eb2b0]">
                  <span>Grafana · Runtime Metrics</span>
                  <span class="text-[#19a8a0]">LIVE</span>
                </div>
                <svg viewBox="0 0 180 34" class="mt-1 h-7 w-full" aria-hidden="true">
                  <path
                    d="M0 26 L18 22 L34 24 L52 14 L70 18 L92 10 L114 15 L136 8 L156 12 L180 7"
                    fill="none"
                    stroke="#19a8a0"
                    stroke-width="2"
                  />
                  <path
                    d="M0 30 L22 28 L46 27 L68 23 L90 25 L118 20 L144 21 L180 18"
                    fill="none"
                    stroke="#e05d1a"
                    stroke-width="1.5"
                    stroke-dasharray="3 2"
                  />
                </svg>
              </div>
            </div>
          </div>
        }

        <!-- 2. OPENSTACK PRIVATE CLOUD -->
        @case ('openstack-cloud') {
          <div class="relative flex h-full w-full flex-col justify-between p-4 sm:p-5">
            <div class="flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-[#9eb2b0]">
              <div class="flex items-center gap-2">
                <span class="inline-block h-2.5 w-2.5 bg-[#e05d1a]"></span>
                <span class="font-semibold text-[#f2efe6]">OpenStack Private Cloud · Topology</span>
              </div>
              <span class="border border-[#e05d1a]/60 bg-[#e05d1a]/15 px-1.5 py-0.5 text-[9px] text-[#f6bc9c]">
                Heat Orchestration
              </span>
            </div>

            <!-- Heat orchestration bar -->
            <div class="mt-2 border border-[#e05d1a]/50 bg-[#e05d1a]/10 px-3 py-1.5 text-center text-[9px] font-semibold text-[#f6bc9c] sm:text-[10px]">
              Heat Template (YAML) · OpenStack CLI Provisioning Layer
            </div>

            <!-- Service grid -->
            <div class="my-auto grid grid-cols-2 gap-2 py-2 sm:grid-cols-4">
              <div class="border border-[#19a8a0]/45 bg-[#121c1d] p-2.5">
                <p class="text-[8px] tracking-wider text-[#7edcd6] uppercase">Compute</p>
                <p class="mt-1 text-xs font-bold text-[#f2efe6]">Nova</p>
                <p class="mt-0.5 text-[8px] text-[#8fa3a1]">Virtual Machines</p>
              </div>
              <div class="border border-[#4c9eff]/45 bg-[#121c1d] p-2.5">
                <p class="text-[8px] tracking-wider text-[#8dc2ff] uppercase">Network</p>
                <p class="mt-1 text-xs font-bold text-[#f2efe6]">Neutron</p>
                <p class="mt-0.5 text-[8px] text-[#8fa3a1]">Subnets &amp; Routers</p>
              </div>
              <div class="border border-[#f0b44c]/45 bg-[#121c1d] p-2.5">
                <p class="text-[8px] tracking-wider text-[#f5cf86] uppercase">Block</p>
                <p class="mt-1 text-xs font-bold text-[#f2efe6]">Cinder</p>
                <p class="mt-0.5 text-[8px] text-[#8fa3a1]">Persistent Volumes</p>
              </div>
              <div class="border border-[#e05d1a]/45 bg-[#121c1d] p-2.5">
                <p class="text-[8px] tracking-wider text-[#f6bc9c] uppercase">Object</p>
                <p class="mt-1 text-xs font-bold text-[#f2efe6]">Swift</p>
                <p class="mt-0.5 text-[8px] text-[#8fa3a1]">Object Containers</p>
              </div>
            </div>

            <!-- CLI terminal bar -->
            <div class="border border-white/12 bg-[#0a0f10] px-3 py-2 text-[9px] text-[#b4c4c2]">
              <span class="text-[#19a8a0]">$</span> openstack stack create -t cloud-stack.yaml private-lab
              <span class="ml-2 text-[#e05d1a]">→ CREATE_COMPLETE</span>
            </div>
          </div>
        }

        <!-- 3. CONTAINERS & PROXMOX -->
        @case ('docker-proxmox') {
          <div class="relative flex h-full w-full flex-col justify-between p-4 sm:p-5">
            <div class="flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-[#9eb2b0]">
              <div class="flex items-center gap-2">
                <span class="inline-block h-2.5 w-2.5 bg-[#2466f6]"></span>
                <span class="font-semibold text-[#f2efe6]">Proxmox VE · Container Orchestration Lab</span>
              </div>
              <span class="border border-[#19a8a0]/50 bg-[#0b7a75]/20 px-1.5 py-0.5 text-[9px] text-[#7edcd6]">
                Cluster View
              </span>
            </div>

            <!-- Host node outer frame -->
            <div class="my-auto grid gap-2.5 py-2 sm:grid-cols-[1.15fr_1fr]">
              <!-- Container runtimes stack -->
              <div class="border border-white/15 bg-[#101819] p-2.5">
                <p class="mb-2 text-[9px] font-semibold text-[#8dc2ff]">Proxmox VE Host · Virtualized Nodes</p>
                <div class="space-y-1.5 text-[9px]">
                  <div class="flex items-center justify-between border border-white/10 bg-[#152022] px-2 py-1.5">
                    <span class="font-semibold text-[#f2efe6]">node-01 · Docker Engine</span>
                    <span class="text-[#19a8a0]">running</span>
                  </div>
                  <div class="flex items-center justify-between border border-white/10 bg-[#152022] px-2 py-1.5">
                    <span class="font-semibold text-[#f2efe6]">node-02 · Docker Swarm</span>
                    <span class="text-[#19a8a0]">manager</span>
                  </div>
                  <div class="flex items-center justify-between border border-[#2466f6]/50 bg-[#2466f6]/15 px-2 py-1.5">
                    <span class="font-semibold text-[#cfe0ff]">node-03 · Kubernetes</span>
                    <span class="text-[#8dc2ff]">pods active</span>
                  </div>
                </div>
              </div>

              <!-- Docker & K8s schematic -->
              <div class="flex flex-col justify-between border border-white/15 bg-[#101819] p-2.5">
                <p class="text-[9px] font-semibold text-[#7edcd6]">Container Grid · Workloads</p>
                <div class="my-2 grid grid-cols-3 gap-1.5">
                  <div class="border border-[#19a8a0]/50 bg-[#0b7a75]/25 py-2 text-center text-[8px] font-bold text-[#eae6dc]">
                    web-01
                  </div>
                  <div class="border border-[#19a8a0]/50 bg-[#0b7a75]/25 py-2 text-center text-[8px] font-bold text-[#eae6dc]">
                    api-01
                  </div>
                  <div class="border border-[#2466f6]/50 bg-[#2466f6]/25 py-2 text-center text-[8px] font-bold text-[#eae6dc]">
                    k8s-pod
                  </div>
                  <div class="border border-[#2466f6]/50 bg-[#2466f6]/25 py-2 text-center text-[8px] font-bold text-[#eae6dc]">
                    k8s-pod
                  </div>
                  <div class="border border-[#e05d1a]/50 bg-[#e05d1a]/20 py-2 text-center text-[8px] font-bold text-[#eae6dc]">
                    db-vol
                  </div>
                  <div class="border border-white/15 bg-[#182325] py-2 text-center text-[8px] text-[#9eb2b0]">
                    proxy
                  </div>
                </div>
                <p class="text-[8px] text-[#8fa3a1]">Docker · Swarm · Kubernetes · Proxmox</p>
              </div>
            </div>

            <div class="border border-white/12 bg-[#0a0f10] px-3 py-1.5 text-[9px] text-[#b4c4c2]">
              <span class="text-[#2466f6]">$</span> kubectl get pods -o wide &amp;&amp; docker stack services lab
            </div>
          </div>
        }

        <!-- 4. AZURE INFRASTRUCTURE (IaC) -->
        @case ('azure-iac') {
          <div class="relative flex h-full w-full flex-col justify-between p-4 sm:p-5">
            <div class="flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-[#9eb2b0]">
              <div class="flex items-center gap-2">
                <span class="inline-block h-2.5 w-2.5 bg-[#0078d4]"></span>
                <span class="font-semibold text-[#f2efe6]">azuredeploy.json · ARM Template IaC</span>
              </div>
              <span class="border border-[#0078d4]/60 bg-[#0078d4]/20 px-1.5 py-0.5 text-[9px] text-[#8dc2ff]">
                Microsoft Azure
              </span>
            </div>

            <div class="my-auto grid gap-3 py-2 sm:grid-cols-[1.2fr_1fr]">
              <!-- Real ARM JSON code snippet -->
              <div class="border border-white/15 bg-[#090e10] p-2.5 text-[8.5px] leading-[1.55] sm:text-[9px]">
                <p class="text-[#78909c]">&#123;</p>
                <p class="pl-2 text-[#c5d1cf]"><span class="text-[#8dc2ff]">"resources"</span>: [</p>
                <p class="pl-4 text-[#c5d1cf]">&#123; <span class="text-[#8dc2ff]">"type"</span>: <span class="text-[#f5cf86]">"Microsoft.Compute/virtualMachines"</span>,</p>
                <p class="pl-6 text-[#c5d1cf]"><span class="text-[#8dc2ff]">"name"</span>: <span class="text-[#7edcd6]">"vm-cloud-lab"</span> &#125;,</p>
                <p class="pl-4 text-[#c5d1cf]">&#123; <span class="text-[#8dc2ff]">"type"</span>: <span class="text-[#f5cf86]">"Microsoft.Storage/storageAccounts"</span>,</p>
                <p class="pl-6 text-[#c5d1cf]"><span class="text-[#8dc2ff]">"sku"</span>: <span class="text-[#7edcd6]">"Standard_LRS"</span> &#125;</p>
                <p class="pl-2 text-[#c5d1cf]">]</p>
                <p class="text-[#78909c]">&#125;</p>
              </div>

              <!-- Provisioned Resource Group -->
              <div class="flex flex-col justify-between border border-[#0078d4]/45 bg-[#10181f] p-2.5">
                <p class="text-[8.5px] font-semibold tracking-wider text-[#8dc2ff] uppercase">
                  Resource Group
                </p>
                <div class="my-2 space-y-2 text-[9px]">
                  <div class="flex items-center gap-2 border border-white/12 bg-[#142029] px-2 py-1.5">
                    <span class="h-2 w-2 bg-[#0078d4]"></span>
                    <span class="font-semibold text-[#f2efe6]">Virtual Machines</span>
                  </div>
                  <div class="flex items-center gap-2 border border-white/12 bg-[#142029] px-2 py-1.5">
                    <span class="h-2 w-2 bg-[#19a8a0]"></span>
                    <span class="font-semibold text-[#f2efe6]">Azure Storage</span>
                  </div>
                  <div class="flex items-center gap-2 border border-white/12 bg-[#142029] px-2 py-1.5">
                    <span class="h-2 w-2 bg-[#f0b44c]"></span>
                    <span class="font-semibold text-[#f2efe6]">ARM Parameters</span>
                  </div>
                </div>
                <p class="text-[8px] text-[#7edcd6]">Repeatable declarative deploy</p>
              </div>
            </div>

            <div class="border border-white/12 bg-[#0a0f10] px-3 py-1.5 text-[9px] text-[#b4c4c2]">
              <span class="text-[#0078d4]">$</span> az deployment group create --template-file azuredeploy.json
            </div>
          </div>
        }

        <!-- 5. AWS APP MIGRATION -->
        @case ('aws-migration') {
          <div class="relative flex h-full w-full flex-col justify-between p-4 sm:p-5">
            <div class="flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-[#9eb2b0]">
              <div class="flex items-center gap-2">
                <span class="inline-block h-2.5 w-2.5 bg-[#ff9900]"></span>
                <span class="font-semibold text-[#f2efe6]">AWS Cloud Migration Architecture</span>
              </div>
              <span class="border border-[#ff9900]/60 bg-[#ff9900]/15 px-1.5 py-0.5 text-[9px] text-[#ffd188]">
                EC2 · S3 · RDS
              </span>
            </div>

            <!-- Migration flow diagram -->
            <div class="my-auto grid grid-cols-[1fr_auto_1.35fr] items-center gap-2 py-2 sm:gap-4">
              <!-- On-Premise source -->
              <div class="border border-dashed border-white/30 bg-[#121718] p-3">
                <p class="text-[8px] tracking-wider text-[#9eb2b0] uppercase">Source</p>
                <p class="mt-1 text-[10px] font-bold text-[#eae6dc] sm:text-xs">On-Premise</p>
                <div class="mt-2 space-y-1 text-[8.5px] text-[#a0b0ae]">
                  <div class="border border-white/10 bg-[#182021] px-2 py-1">App Server</div>
                  <div class="border border-white/10 bg-[#182021] px-2 py-1">Local Files</div>
                  <div class="border border-white/10 bg-[#182021] px-2 py-1">Local Database</div>
                </div>
              </div>

              <!-- Directional arrow -->
              <div class="flex flex-col items-center justify-center text-[#ff9900]">
                <span class="text-[8px] font-semibold uppercase">Migrate</span>
                <span class="text-lg leading-none font-bold sm:text-2xl">→</span>
              </div>

              <!-- AWS target cloud -->
              <div class="border border-[#ff9900]/60 bg-[#1d1710] p-3">
                <p class="text-[8px] tracking-wider text-[#ffd188] uppercase">Target Cloud · AWS</p>
                <p class="mt-1 text-[10px] font-bold text-[#f4f1e8] sm:text-xs">Cloud Architecture</p>
                <div class="mt-2 space-y-1 text-[8.5px]">
                  <div class="flex items-center justify-between border border-[#ff9900]/40 bg-[#2a2015] px-2 py-1">
                    <span class="font-bold text-[#ffd188]">Amazon EC2</span>
                    <span class="text-[#d6c2a5]">Compute</span>
                  </div>
                  <div class="flex items-center justify-between border border-[#19a8a0]/45 bg-[#112020] px-2 py-1">
                    <span class="font-bold text-[#7edcd6]">Amazon S3</span>
                    <span class="text-[#b6d4d2]">Storage</span>
                  </div>
                  <div class="flex items-center justify-between border border-[#4c9eff]/45 bg-[#121e2b] px-2 py-1">
                    <span class="font-bold text-[#8dc2ff]">Amazon RDS</span>
                    <span class="text-[#b8cfe8]">Database</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="border border-white/12 bg-[#0a0f10] px-3 py-1.5 text-[9px] text-[#b4c4c2]">
              Workload mapping: Server → <span class="text-[#ffd188]">EC2</span> · Files → <span class="text-[#7edcd6]">S3</span> · DB → <span class="text-[#8dc2ff]">RDS</span>
            </div>
          </div>
        }

        @default {
          <div class="relative flex h-full w-full items-center justify-center p-4">
            <span class="font-pixel text-base text-[#f2efe6]">{{ projectId() }}</span>
          </div>
        }
      }
    </div>
  `,
})
export class ProjectPreview {
  readonly projectId = input.required<string>();
  readonly alt = input<string>('Project architecture preview');
}
