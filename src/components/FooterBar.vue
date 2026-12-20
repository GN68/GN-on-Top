<script lang="ts" setup>
import { Icon } from '@iconify/vue'
import ContentPanel from './ContentPanel.vue'
import LogoGN from './LogoGN.vue'
import SmartLink from './utils/SmartLink.vue'
</script>

<template>
  <footer class="footer-bar">
    <ContentPanel :width="54" class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <LogoGN />
        </div>

        <nav class="footer-links" aria-label="Footer navigation">
          <SmartLink to="/about" class="footer-link">About Me</SmartLink>
          <span class="link-sep" aria-hidden="true">/</span>
          <SmartLink to="/tos" class="footer-link">Commission Terms &amp; Refund Policy</SmartLink>
          <span class="link-sep" aria-hidden="true">/</span>
          <SmartLink to="https://github.com/GN68/GN-on-Top" class="footer-link">
            <span>View Source</span>
            <Icon icon="material-symbols:arrow-outward" width="13" class="ext-icon" />
          </SmartLink>
        </nav>
      </div>

      <div class="footer-bottom">
        <span class="copyright">© Copyright 2022-2026 GNanimates. All rights reserved</span>
      </div>
    </ContentPanel>
  </footer>
</template>

<style scoped>
.footer-bar {
  background-image: linear-gradient(rgba(12, 15, 20, 0.88), rgba(20, 32, 12, 0.863));
  border-top: 1px solid var(--border-subtle);
  padding: 1.5rem 0 1.25rem;
  margin-top: 3rem;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.footer-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem 2rem;
  flex-wrap: wrap;
}

.footer-brand {
  flex-shrink: 0;
}

.footer-links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem 0.75rem;
}

.footer-link {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--text-secondary);
  text-decoration: none;
  padding: 0.2rem 0;
  border-bottom: 1px solid transparent;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.footer-link:hover {
  color: var(--text-accent);
  border-bottom-color: rgba(153, 230, 95, 0.5);
  opacity: 1;
}

.footer-link.router-link-active {
  color: var(--text-accent);
}

.ext-icon {
  opacity: 0.7;
  transition: transform 0.15s ease, opacity 0.15s ease;
}

.footer-link:hover .ext-icon {
  opacity: 1;
  transform: translate(1px, -1px);
}

.link-sep {
  color: rgba(146, 161, 185, 0.28);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  user-select: none;
}

.footer-bottom {
  padding-top: 0.9rem;
  border-top: 1px solid var(--border-divider);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.copyright {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--text-muted);
  letter-spacing: 0.02em;
}

@media (max-width: 640px) {
  .footer-top {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .footer-links {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.35rem;
  }

  .link-sep {
    display: none;
  }
}
</style>
