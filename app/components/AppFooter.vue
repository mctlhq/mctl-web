<template>
  <footer class="day-footer">
    <div class="day-wrap">
      <a class="day-logo" href="/" aria-label="MCTL home"><span>M</span>CTL</a>
      <nav aria-label="Footer">
        <a v-if="$route.path !== '/'" href="/#apps">Connect an app</a>
        <a href="/contact/">Contact</a>
        <a href="/privacy/">Privacy</a>
      </nav>
    </div>
  </footer>
</template>
