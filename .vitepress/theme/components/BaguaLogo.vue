<template>
  <svg
    class="bagua-logo"
    viewBox="0 0 100 100"
    width="100%"
    height="100%"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <radialGradient id="baguaBg" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#f5e6c8" />
        <stop offset="70%" stop-color="#e3c88f" />
        <stop offset="100%" stop-color="#b58f4a" />
      </radialGradient>

      <linearGradient id="baguaLine" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#1a1a1a" />
        <stop offset="100%" stop-color="#3b2f1a" />
      </linearGradient>
    </defs>

    <!-- 外圈 -->
    <circle cx="50" cy="50" r="48" fill="url(#baguaBg)" />
    <circle cx="50" cy="50" r="46" fill="none" stroke="#1a1a1a" stroke-width="0.6" opacity="0.35" />
    <circle cx="50" cy="50" r="43" fill="none" stroke="#1a1a1a" stroke-width="0.4" opacity="0.25" />

    <!-- 八卦主体：太极 + 八方卦线 -->
    <g class="bagua-main" stroke="url(#baguaLine)" stroke-width="1.1" stroke-linecap="round">
      <!-- 外圈八卦方位线 -->
      <circle cx="50" cy="50" r="34" fill="none" />

      <!-- 八方分隔线 -->
      <line x1="50" y1="16" x2="50" y2="84" />
      <line x1="16" y1="50" x2="84" y2="50" />
      <line x1="26" y1="26" x2="74" y2="74" />
      <line x1="74" y1="26" x2="26" y2="74" />

      <!-- 乾 三条阳爻 -->
      <g transform="translate(50, 8) rotate(0 50 50)">
        <line x1="42" y1="14" x2="58" y2="14" />
        <line x1="42" y1="10" x2="58" y2="10" />
        <line x1="42" y1="6" x2="58" y2="6" />
      </g>

      <!-- 兑 上缺 -->
      <g transform="translate(76, 24) rotate(45 50 50)">
        <line x1="42" y1="14" x2="58" y2="14" />
        <line x1="42" y1="10" x2="48" y2="10" />
        <line x1="52" y1="10" x2="58" y2="10" />
        <line x1="42" y1="6" x2="58" y2="6" />
      </g>

      <!-- 离 中缺 -->
      <g transform="translate(92, 50) rotate(90 50 50)">
        <line x1="42" y1="14" x2="58" y2="14" />
        <line x1="42" y1="10" x2="48" y2="10" />
        <line x1="52" y1="10" x2="58" y2="10" />
        <line x1="42" y1="6" x2="58" y2="6" />
      </g>

      <!-- 震 下缺 -->
      <g transform="translate(76, 76) rotate(135 50 50)">
        <line x1="42" y1="14" x2="48" y2="14" />
        <line x1="52" y1="14" x2="58" y2="14" />
        <line x1="42" y1="10" x2="58" y2="10" />
        <line x1="42" y1="6" x2="58" y2="6" />
      </g>

      <!-- 巽 上缺 -->
      <g transform="translate(50, 92) rotate(180 50 50)">
        <line x1="42" y1="14" x2="48" y2="14" />
        <line x1="52" y1="14" x2="58" y2="14" />
        <line x1="42" y1="10" x2="58" y2="10" />
        <line x1="42" y1="6" x2="58" y2="6" />
      </g>

      <!-- 坎 中实 -->
      <g transform="translate(24, 76) rotate(225 50 50)">
        <line x1="42" y1="14" x2="58" y2="14" />
        <line x1="42" y1="10" x2="58" y2="10" />
        <line x1="42" y1="6" x2="48" y2="6" />
        <line x1="52" y1="6" x2="58" y2="6" />
      </g>

      <!-- 艮 上实 -->
      <g transform="translate(8, 50) rotate(270 50 50)">
        <line x1="42" y1="14" x2="58" y2="14" />
        <line x1="42" y1="10" x2="48" y2="10" />
        <line x1="52" y1="10" x2="58" y2="10" />
        <line x1="42" y1="6" x2="48" y2="6" />
        <line x1="52" y1="6" x2="58" y2="6" />
      </g>

      <!-- 坤 三阴 -->
      <g transform="translate(24, 24) rotate(315 50 50)">
        <line x1="42" y1="14" x2="48" y2="14" />
        <line x1="52" y1="14" x2="58" y2="14" />
        <line x1="42" y1="10" x2="48" y2="10" />
        <line x1="52" y1="10" x2="58" y2="10" />
        <line x1="42" y1="6" x2="48" y2="6" />
        <line x1="52" y1="6" x2="58" y2="6" />
      </g>
    </g>

    <!-- 中心太极 -->
    <circle cx="50" cy="50" r="13" fill="#161616" />
    <path
      d="M50 37 A13 13 0 0 1 50 63 A6.5 6.5 0 0 1 50 50 A6.5 6.5 0 0 0 50 37 Z"
      fill="#e3c88f"
    />
    <circle cx="50" cy="43.5" r="1.8" fill="#e3c88f" />
    <circle cx="50" cy="56.5" r="1.8" fill="#161616" />
  </svg>
</template>

<style scoped>
.bagua-logo {
  display: block;
  width: 120px;
  height: 120px;
}

@media (min-width: 1024px) {
  .bagua-logo {
    width: 148px;
    height: 148px;
  }
}
</style>
