import {ChangeDetectionStrategy, Component, input} from '@angular/core';

@Component({
  selector: 'app-skill-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      class="block shrink-0"
    >
      @switch (skillId()) {
        @case ('aws') {
          <path
            d="M4.5 14.5C7.2 17 11.4 18 15.6 17.1C17.2 16.8 18.6 16.2 19.6 15.4"
            [attr.stroke]="active() ? '#f4f1e8' : '#ff9900'"
            stroke-width="2"
            stroke-linecap="round"
          />
          <path
            d="M17.2 14.6L20.1 15.1L19.1 17.9"
            [attr.stroke]="active() ? '#f4f1e8' : '#ff9900'"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <text
            x="12"
            y="12.2"
            text-anchor="middle"
            [attr.fill]="active() ? '#f4f1e8' : '#232f3e'"
            font-size="7.5"
            font-weight="800"
            font-family="monospace"
          >
            AWS
          </text>
        }
        @case ('azure') {
          <path
            d="M13.2 4L6.8 19.5H11L13.3 13.7L17.4 19.5H20L13.2 4Z"
            [attr.fill]="active() ? '#f4f1e8' : '#0078d4'"
          />
          <path
            d="M4 17.8L8.4 7.6L11.2 13.2L6.8 17.8H4Z"
            [attr.fill]="active() ? '#bfece9' : '#50e6ff'"
          />
        }
        @case ('openstack') {
          <rect
            x="3.5"
            y="4"
            width="17"
            height="16"
            rx="2.5"
            [attr.stroke]="active() ? '#f4f1e8' : '#da1a32'"
            stroke-width="3"
          />
          <rect
            x="7.5"
            y="8.5"
            width="9"
            height="7"
            fill="transparent"
          />
          <line x1="2" y1="9.5" x2="22" y2="9.5" [attr.stroke]="active() ? '#0b7a75' : '#eae6dc'" stroke-width="2" />
          <line x1="2" y1="14.5" x2="22" y2="14.5" [attr.stroke]="active() ? '#0b7a75' : '#eae6dc'" stroke-width="2" />
        }
        @case ('docker') {
          <g [attr.fill]="active() ? '#f4f1e8' : '#2496ed'">
            <rect x="6" y="9" width="2.4" height="2.4" />
            <rect x="9" y="9" width="2.4" height="2.4" />
            <rect x="12" y="9" width="2.4" height="2.4" />
            <rect x="9" y="6" width="2.4" height="2.4" />
            <rect x="12" y="6" width="2.4" height="2.4" />
            <path d="M3 12.2H16.8C17.4 11 18.6 10.6 19.7 11C20.2 10.3 21.1 10.2 21.7 10.7C21.5 11.7 21 12.5 20 12.8C19.3 16.5 16.3 19 11.5 19C6.8 19 3.4 16.5 3 12.2Z" />
          </g>
        }
        @case ('kubernetes') {
          <polygon
            points="12,2.8 19.3,6.3 21.1,14.2 16,20.6 8,20.6 2.9,14.2 4.7,6.3"
            [attr.fill]="active() ? '#f4f1e8' : '#326ce5'"
          />
          <circle cx="12" cy="12" r="3.4" stroke="#0b1829" stroke-width="1.3" fill="none" />
          <line x1="12" y1="6.2" x2="12" y2="17.8" stroke="#0b1829" stroke-width="1.2" />
          <line x1="7" y1="9.2" x2="17" y2="14.8" stroke="#0b1829" stroke-width="1.2" />
          <line x1="17" y1="9.2" x2="7" y2="14.8" stroke="#0b1829" stroke-width="1.2" />
        }
        @case ('gitlab') {
          <path
            d="M12 20.2L4.2 14.3L5.9 5.5L8.7 12.4H15.3L18.1 5.5L19.8 14.3L12 20.2Z"
            [attr.fill]="active() ? '#f4f1e8' : '#fc6d26'"
          />
          <path
            d="M12 20.2L8.7 12.4H15.3L12 20.2Z"
            [attr.fill]="active() ? '#bfece9' : '#e24329'"
          />
        }
        @case ('terraform') {
          <g [attr.fill]="active() ? '#f4f1e8' : '#7b42bc'">
            <polygon points="4,4.5 9.2,7.5 9.2,13 4,10" />
            <polygon points="10.2,8 15.4,11 15.4,16.5 10.2,13.5" />
            <polygon points="10.2,14.5 15.4,17.5 15.4,22 10.2,19" />
            <polygon
              points="16.4,11 21.2,8.2 21.2,13.7 16.4,16.5"
              [attr.fill]="active() ? '#bfece9' : '#5c4ee5'"
            />
          </g>
        }
        @case ('grafana') {
          <path
            d="M12 4C8.2 4 5 7 5 11.2C5 15.4 8.2 19 12.5 19C16.2 19 19 16.3 19 12.8C19 9.7 16.7 7.5 13.7 7.5C11.1 7.5 9.3 9.2 9.3 11.7C9.3 13.7 10.7 15.2 12.7 15.2C14.1 15.2 15.1 14.3 15.1 13"
            [attr.stroke]="active() ? '#f4f1e8' : '#f46800'"
            stroke-width="2.4"
            stroke-linecap="round"
            fill="none"
          />
        }
        @case ('zabbix') {
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="1.5"
            [attr.fill]="active() ? '#f4f1e8' : '#d40000'"
          />
          <path
            d="M7.5 8H16.5L8.2 16H16.5"
            [attr.stroke]="active() ? '#0b7a75' : '#ffffff'"
            stroke-width="2.2"
            stroke-linecap="square"
            stroke-linejoin="miter"
            fill="none"
          />
        }
        @case ('wazuh') {
          <path
            d="M12 3.2L19 6.2V12.5C19 16.8 15.9 19.7 12 21C8.1 19.7 5 16.8 5 12.5V6.2L12 3.2Z"
            [attr.fill]="active() ? '#f4f1e8' : '#00a9e0'"
          />
          <path
            d="M8.3 9.5L9.9 15L12 10.6L14.1 15L15.7 9.5"
            [attr.stroke]="active() ? '#0b7a75' : '#ffffff'"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            fill="none"
          />
        }
        @case ('proxmox') {
          <path
            d="M5.5 6.5L12 12.8L18.5 6.5"
            [attr.stroke]="active() ? '#f4f1e8' : '#e57000'"
            stroke-width="2.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M5.5 17.5L12 11.2L18.5 17.5"
            [attr.stroke]="active() ? '#bfece9' : '#2d2d2d'"
            stroke-width="2.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        }
        @case ('linux') {
          <circle
            cx="12"
            cy="12"
            r="8.8"
            [attr.fill]="active() ? '#f4f1e8' : '#e95420'"
          />
          <circle
            cx="12"
            cy="12"
            r="4.4"
            [attr.stroke]="active() ? '#0b7a75' : '#ffffff'"
            stroke-width="2"
            fill="none"
          />
          <circle cx="12" cy="5.8" r="1.3" [attr.fill]="active() ? '#0b7a75' : '#ffffff'" />
          <circle cx="6.7" cy="15.1" r="1.3" [attr.fill]="active() ? '#0b7a75' : '#ffffff'" />
          <circle cx="17.3" cy="15.1" r="1.3" [attr.fill]="active() ? '#0b7a75' : '#ffffff'" />
        }
        @case ('winserver') {
          <g [attr.fill]="active() ? '#f4f1e8' : '#00a4ef'">
            <rect x="4" y="4" width="7.2" height="7.2" />
            <rect x="12.8" y="4" width="7.2" height="7.2" />
            <rect x="4" y="12.8" width="7.2" height="7.2" />
            <rect x="12.8" y="12.8" width="7.2" height="7.2" />
          </g>
        }
        @case ('angular') {
          <path
            d="M12 2.8L20 5.6L18.7 16.5L12 21.2L5.3 16.5L4 5.6L12 2.8Z"
            [attr.fill]="active() ? '#f4f1e8' : '#dd0031'"
          />
          <path
            d="M12 6.6L8 15.8H9.8L10.6 13.8H13.4L14.2 15.8H16L12 6.6ZM11.1 12.2L12 9.8L12.9 12.2H11.1Z"
            [attr.fill]="active() ? '#0b7a75' : '#ffffff'"
          />
        }
        @case ('react') {
          <circle cx="12" cy="12" r="2.1" [attr.fill]="active() ? '#f4f1e8' : '#0088a9'" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            [attr.stroke]="active() ? '#f4f1e8' : '#0088a9'"
            stroke-width="1.5"
            fill="none"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            [attr.stroke]="active() ? '#f4f1e8' : '#0088a9'"
            stroke-width="1.5"
            fill="none"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(-60 12 12)"
            [attr.stroke]="active() ? '#f4f1e8' : '#0088a9'"
            stroke-width="1.5"
            fill="none"
          />
        }
        @case ('dotnet') {
          <rect
            x="3"
            y="4"
            width="18"
            height="16"
            rx="2.5"
            [attr.fill]="active() ? '#f4f1e8' : '#512bd4'"
          />
          <text
            x="12"
            y="14.5"
            text-anchor="middle"
            [attr.fill]="active() ? '#0b7a75' : '#ffffff'"
            font-size="6.4"
            font-weight="800"
            font-family="monospace"
          >
            .NET
          </text>
        }
        @default {
          <rect
            x="5"
            y="5"
            width="14"
            height="14"
            rx="2"
            [attr.stroke]="active() ? '#f4f1e8' : '#0b7a75'"
            stroke-width="2"
          />
        }
      }
    </svg>
  `,
})
export class SkillLogo {
  readonly skillId = input.required<string>();
  readonly active = input<boolean>(false);
  readonly size = input<number>(16);
}
