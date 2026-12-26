import { Component } from '@angular/core';

/** Villano original de la página: cuernos, capucha violeta y ojos ámbar. */
@Component({
  selector: 'app-dark-lord',
  template: `
    <svg viewBox="0 0 240 220" role="img" aria-label="Un señor oscuro con cuernos">
      <path class="horn" d="M78 72C38 66 18 40 22 8c14 26 36 36 68 38Z" />
      <path class="horn" d="M162 72c40-6 60-32 56-64-14 26-36 36-68 38Z" />
      <path class="cloak" d="M14 220c8-48 36-66 68-74h76c32 8 60 26 68 74Z" />
      <path class="hood" d="M120 26c-48 6-64 46-58 96l24 42h68l24-42c6-50-10-90-58-96Z" />
      <path class="face" d="M120 58c-30 4-38 30-34 56l20 34h28l20-34c4-26-4-52-34-56Z" />
      <path class="eye" d="m94 98 20 8-18 4Zm52 0-20 8 18 4Z" />
      <path class="mark" d="m104 176-14 12 14 12m32-24 14 12-14 12m-10-28-12 32" />
    </svg>
  `,
  styles: `
    :host {
      display: block;
    }
    svg {
      display: block;
      width: 100%;
      filter: drop-shadow(0 0 16px rgb(255 43 58 / 45%));
    }
    .horn {
      fill: #6d6478;
    }
    .cloak {
      fill: #1d1030;
      stroke: #8a4dff;
      stroke-width: 2;
    }
    .hood {
      fill: #2c1647;
      stroke: #ff2b3a;
      stroke-width: 2;
    }
    .face {
      fill: #07040c;
    }
    .eye {
      fill: #ffb020;
      filter: drop-shadow(0 0 6px #ffb020);
    }
    .mark {
      fill: none;
      stroke: #ff2b3a;
      stroke-width: 5;
      stroke-linecap: round;
    }
  `,
})
export class DarkLord {}
