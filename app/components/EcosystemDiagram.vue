<template>
  <div class="diagram" aria-hidden="true">
    <svg viewBox="0 0 590 364" fill="none">
      <defs>
        <linearGradient id="face" x2=".4" y2="1">
          <stop offset="0" stop-color="var(--tileTop)" />
          <stop offset="1" stop-color="var(--tileBase)" />
        </linearGradient>
        <linearGradient id="rim" x2="1" y2="0">
          <stop offset="0" stop-color="var(--rim1)" />
          <stop offset="0.43" stop-color="var(--rim1)" />
          <stop offset="0.56" stop-color="var(--rim2)" />
          <stop offset="1" stop-color="var(--rim3)" />
        </linearGradient>
        <linearGradient id="hot" x2=".4" y2="1">
          <stop offset="0" stop-color="#ff9768" />
          <stop offset="0.58" stop-color="#ff6b42" />
          <stop offset="1" stop-color="#ee4925" />
        </linearGradient>
        <linearGradient id="hotEdge" x2="1" y2="0">
          <stop offset="0" stop-color="#f75d38" />
          <stop offset="0.43" stop-color="#f65631" />
          <stop offset="0.56" stop-color="#cf3819" />
          <stop offset="1" stop-color="#e64521" />
        </linearGradient>
        <filter id="shade" x="-.5" y="-.6" width="2" height="2.5"><feGaussianBlur stdDeviation="9" /></filter>
        <pattern id="mesh" width="68" height="39.2" patternUnits="userSpaceOnUse">
          <path d="M0 0 68 39.2 M0 39.2 68 0" stroke="var(--mesh)" stroke-width=".8" />
        </pattern>
        <radialGradient id="fade">
          <stop offset=".55" stop-color="white" />
          <stop offset="1" stop-color="white" stop-opacity="0" />
        </radialGradient>
        <mask id="mask"><ellipse cx="295" cy="193" rx="300" ry="193" fill="url(#fade)" /></mask>
      </defs>
      <rect width="590" height="364" fill="url(#mesh)" mask="url(#mask)" />
      <g stroke="var(--rail)" stroke-width="1.2" stroke-linecap="round">
        <path d="M48 181 296 37 545 181 296 325Z" stroke-dasharray="3 6" />
        <path
          d="M16 177l49 28m457-8 54-31M236 335l36-21m-14-275 36 21M83 119 31 149m462 104 60-34"
          opacity=".55"
        />
        <path
          d="m78 196 8 0m-4-4v8m398-143h8m-4-4v8M177 302h8m-4-4v8M26 103h8m-4-4v8m484 160h8m-4-4v8M332 22h8m-4-4v8"
        />
      </g>
      <g stroke="var(--wire)" stroke-width="1.65" stroke-linejoin="round">
        <path d="m118 87 350 201M462 89 122 285" />
        <path d="M182 97 295 162 410 96M182 271 295 206 408 271" stroke-dasharray="4 5" opacity=".65" />
      </g>
      <g transform="translate(188 127)">
        <ellipse rx="6" ry="4.3" fill="var(--paper)" stroke="var(--accent)" stroke-width="1.5" />
        <ellipse rx="2.5" ry="1.8" fill="var(--accent)" />
      </g>
      <g transform="translate(402 124)">
        <ellipse rx="6" ry="4.3" fill="var(--paper)" stroke="var(--accent)" stroke-width="1.5" />
        <ellipse rx="2.5" ry="1.8" fill="var(--accent)" />
      </g>
      <g transform="translate(194 243)">
        <ellipse rx="6" ry="4.3" fill="var(--paper)" stroke="var(--accent)" stroke-width="1.5" />
        <ellipse rx="2.5" ry="1.8" fill="var(--accent)" />
      </g>
      <g transform="translate(397 247)">
        <ellipse rx="6" ry="4.3" fill="var(--paper)" stroke="var(--accent)" stroke-width="1.5" />
        <ellipse rx="2.5" ry="1.8" fill="var(--accent)" />
      </g>
      <g stroke="var(--outline)" stroke-width=".85">
        <g transform="translate(122 67)" class="node tg">
          <path
            d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
            transform="translate(0 26)"
            filter="url(#shade)"
            class="shade"
          />
          <g transform="translate(0 4)">
            <path d="M-68 0V14Q-68 18-61 22L-14 49Q0 57 14 49L61 22Q68 18 68 14V0Z" fill="url(#rim)" />
            <path
              d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
              fill="url(#face)"
            />
            <path
              d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
              transform="scale(.97 .96)"
              fill="none"
              stroke="#fff"
              opacity="var(--gleam)"
              stroke-width="1.2"
            />
          </g>
          <path d="M-62 14 -15 41Q0 50 15 41L62 14" fill="none" opacity=".38" />
          <g transform="translate(0 3) scale(1 .81) translate(-23 -23)" stroke="none">
            <svg
              width="46"
              height="46"
              class="ico i-tg"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linejoin="round"
              stroke-linecap="round"
            >
              <path
                d="M21.8 3.2c-.4-.3-1-.2-1.8.1L2.9 10.1c-1.3.5-1.2 1.3-.2 1.6l4.5 1.4 10.6-6.6c.5-.3.9-.1.5.3l-8.6 7.8-.3 4.5c.5 0 .7-.2 1-.5l2.2-2.2 4.5 3.3c.9.6 1.6.3 1.8-.9l3.2-14.2q.2-1-.3-1.4Z"
                stroke="none"
                fill="currentColor"
              />
            </svg>
          </g>
        </g>
        <g transform="translate(459 67)" class="node alice">
          <path
            d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
            transform="translate(0 26)"
            filter="url(#shade)"
            class="shade"
          />
          <g transform="translate(0 4)">
            <path d="M-68 0V14Q-68 18-61 22L-14 49Q0 57 14 49L61 22Q68 18 68 14V0Z" fill="url(#rim)" />
            <path
              d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
              fill="url(#face)"
            />
            <path
              d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
              transform="scale(.97 .96)"
              fill="none"
              stroke="#fff"
              opacity="var(--gleam)"
              stroke-width="1.2"
            />
          </g>
          <path d="M-62 14 -15 41Q0 50 15 41L62 14" fill="none" opacity=".38" />
          <g transform="translate(0 3) scale(1 .81) translate(-23 -23)" stroke="none">
            <svg
              width="46"
              height="46"
              class="ico i-alice"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linejoin="round"
              stroke-linecap="round"
            >
              <path d="M2 10v4m5-8v12m5-15v18m5-15v12m5-8v4" stroke-width="2.6" />
            </svg>
          </g>
        </g>
        <g transform="translate(293 159) scale(1.47)">
          <path
            d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
            transform="translate(0 44)"
            filter="url(#shade)"
            class="shade"
          />
          <g transform="translate(0 31)">
            <path d="M-68 0V14Q-68 18-61 22L-14 49Q0 57 14 49L61 22Q68 18 68 14V0Z" fill="url(#rim)" />
            <path
              d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
              fill="url(#face)"
            />
            <path
              d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
              transform="scale(.97 .96)"
              fill="none"
              stroke="#fff"
              opacity="var(--gleam)"
              stroke-width="1.2"
            />
          </g>
          <g transform="translate(0 16)">
            <path d="M-68 0V14Q-68 18-61 22L-14 49Q0 57 14 49L61 22Q68 18 68 14V0Z" fill="url(#rim)" />
            <path
              d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
              fill="url(#face)"
            />
            <path
              d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
              transform="scale(.97 .96)"
              fill="none"
              stroke="#fff"
              opacity="var(--gleam)"
              stroke-width="1.2"
            />
          </g>
          <g stroke="#b84322">
            <g transform="translate(0 1)">
              <path d="M-68 0V14Q-68 18-61 22L-14 49Q0 57 14 49L61 22Q68 18 68 14V0Z" fill="url(#hotEdge)" />
              <path
                d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
                fill="url(#hot)"
              />
              <path
                d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
                transform="scale(.97 .96)"
                fill="none"
                stroke="#fff"
                opacity=".32"
                stroke-width="1.2"
              />
            </g>
          </g>
          <path
            d="M-27 5v-13l15-8L0-3l12-13 15 8V5L17 11V-4L1 12h-2L-17-4V11Z"
            stroke="none"
            fill="#fffaf2"
          />
          <path
            d="M-51 28l30 17m-30-2 30 17"
            stroke="var(--outline)"
            opacity=".9"
            stroke-width="2"
            stroke-linecap="round"
          />
          <path
            d="M26 56l6-3.5m5-3 6-3.5m5-3 6-3.5"
            stroke="var(--accent)"
            stroke-width="2"
            stroke-linecap="round"
          />
        </g>
        <g transform="translate(122 267)" class="node gm">
          <path
            d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
            transform="translate(0 26)"
            filter="url(#shade)"
            class="shade"
          />
          <g transform="translate(0 4)">
            <path d="M-68 0V14Q-68 18-61 22L-14 49Q0 57 14 49L61 22Q68 18 68 14V0Z" fill="url(#rim)" />
            <path
              d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
              fill="url(#face)"
            />
            <path
              d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
              transform="scale(.97 .96)"
              fill="none"
              stroke="#fff"
              opacity="var(--gleam)"
              stroke-width="1.2"
            />
          </g>
          <path d="M-62 14 -15 41Q0 50 15 41L62 14" fill="none" opacity=".38" />
          <g transform="translate(0 3) scale(1 .81) translate(-23 -23)" stroke="none">
            <svg
              width="46"
              height="46"
              class="ico i-gm"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linejoin="round"
              stroke-linecap="round"
            >
              <rect x="2" y="6.8" width="20" height="14.2" rx="2.8" />
              <path d="M8 6.8V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.8M2 11q10 5 20 0m-10 1.5v3" />
            </svg>
          </g>
        </g>
        <g transform="translate(459 267)" class="node academy">
          <path
            d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
            transform="translate(0 26)"
            filter="url(#shade)"
            class="shade"
          />
          <g transform="translate(0 4)">
            <path d="M-68 0V14Q-68 18-61 22L-14 49Q0 57 14 49L61 22Q68 18 68 14V0Z" fill="url(#rim)" />
            <path
              d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
              fill="url(#face)"
            />
            <path
              d="M-61 -8 Q-75 0 -61 8 L-14 35 Q0 43 14 35 L61 8 Q75 0 61 -8 L14 -35 Q0 -43 -14 -35Z"
              transform="scale(.97 .96)"
              fill="none"
              stroke="#fff"
              opacity="var(--gleam)"
              stroke-width="1.2"
            />
          </g>
          <path d="M-62 14 -15 41Q0 50 15 41L62 14" fill="none" opacity=".38" />
          <g transform="translate(0 3) scale(1 .81) translate(-23 -23)" stroke="none">
            <svg
              width="46"
              height="46"
              class="ico i-academy"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linejoin="round"
              stroke-linecap="round"
            >
              <path d="m1 9 11-5 11 5-11 5ZM5.5 11.3V17q6.5 5 13 0v-5.7M22.6 9v7" />
            </svg>
          </g>
        </g>
      </g>
    </svg>
  </div>
</template>
