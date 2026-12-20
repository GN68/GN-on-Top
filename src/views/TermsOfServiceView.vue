<script setup lang="ts">
import ContentPanel from '@/components/ContentPanel.vue'
import MarkdownPage from '@/components/MarkdownPage.vue'

const tosMarkdown = `
*Last Updated: December 2026*

By commissioning **GN** (\`GNanimates\` / \`GNUI\` / \`GN68s\`), you agree that you have read, understood, and accepted all of the terms below. Please read everything carefully before requesting a commission.

## TL;DR
- **Scope:** Figura / Blockbench animations & light-to-moderate Lua scripting. No NSFW, hate speech, or extreme gore. I reserve the right to decline any request.
- **Payment:** USD via **[Ko-fi](https://ko-fi.com/gn_)** only (no gift cards, crypto, or trades). First-time clients pay a small upfront deposit; the rest is paid after final preview approval before files are delivered.
- **Revisions & Deadlines:** Small WIP tweaks are included; major redos or extra additions cost extra. Turnaround depends on my schedule mention strict deadlines upfront.
- **Usage & Portfolio:** Personal use only (streaming/YouTube is fine); no reselling or redistributing without agreeing on commercial rights first. I will always ask for your permission before posting completed clips to my portfolio.
- **Refunds:** **100%** before work starts, **partial** if canceled mid-way (you receive the current project state), and **non-refundable** after completion & delivery. Always message me directly instead of filing a chargeback.

---

## 1. Scope & Boundaries

I primarily offer **3D / Figura animations** (poses, walks, runs, attacks, emotes, combat/action loops, etc.) as well as **light-to-moderate Lua scripting**.

### What I Will Do
- Character animations for Figura / Minecraft avatars (Blockbench)
- Custom poses, locomotion cycles, combat actions, emotes, and idle animations
- Basic-to-moderate Figura Lua scripting (quoted case-by-case)

### What I Will NOT Do
- NSFW, sexually explicit, or fetish content
- Hate speech, slurs, harassment, or discriminatory themes
- Extreme gore or graphic violence
- Complex full-scale scripting systems outside what I am comfortable taking on

> **Right to Decline:** I reserve the right to decline any commission request for any reason if I am uncomfortable with the content, complexity, or requested timeline.

---

## 2. Proposals, References & Clarification

- **Clear Scope First:** I do not work off vague assumptions. Before any work begins, we will go through your request in a commission thread and clarify **every animation and behavior** you want so we are completely on the same page.
- **Required Files & References:** Please provide a working avatar/model file (if I am animating an existing avatar), clear descriptions, and visual or video references whenever possible.
- **No Unapproved Scope Creep:** Any extra animations or scripting features added after the scope and price have been agreed upon will be priced separately.

---

## 3. Pricing & Payment

Starting reference rates (final price adjusts based on complexity):
- **Pose:** starting at \`$5 USD\`
- **Walk / Attack / Standard Cycle:** starting at \`$20 USD\`
- **Scripting:** varies significantly depending on complexity and is quoted per request

### Accepted Payment Methods
- All payments are handled in **USD** through **[Ko-fi](https://ko-fi.com/gn_)** (supports PayPal and debit/credit cards).
- **Not Accepted:** Gift cards, cryptocurrency, NFTs, trades, or in-game currency.

### Payment Schedule
1. **Quote:** Once your list of animations is clarified, I will give you an estimated total price so you can decide if you want to proceed.
2. **First-Time Clients (Confirmation Deposit):** If this is your first time commissioning me, a small upfront payment is required to confirm you are able to pay before I begin working.
3. **Final Payment & Delivery:** Once I send the final preview showcasing the completed work and you have no remaining issues, I will request the remaining payment. Project files are delivered immediately after full payment is received, and I will personally help you move the animations onto your avatar afterwards.

---

## 4. Revisions

- I will send occasional **progress updates** during the commission so we can catch issues early.
- **Small tweaks and adjustments** during the work-in-progress (WIP) stage are included at no extra cost.
- **Major revisions** (e.g., completely redoing an already-approved animation, changing the character rig mid-way, or requesting changes *after* final approval/delivery) may incur an additional fee depending on the amount of extra work required.

---

## 5. Deadlines & Wait Times

- Turnaround time depends on the complexity of your request, my current queue, and my college/personal schedule.
- I do not guarantee instant delivery, so please be patient, I will update you in our thread whenever meaningful progress is made.
- If you have a **strict deadline**, you must mention it **before** I accept the commission. Rush requests may be declined or require an extra fee.

---

## 6. Usage Rights, Ownership & Portfolio

- **Personal Use:** By default, commissioned animations and scripts are for **personal, non-commercial use** (using your avatar in-game, casual streaming, YouTube videos, etc. is totally fine!).
- **No Resale or Redistribution:** You may **not** resell, redistribute, or claim my animations/scripts as your own work. Credit (\`GN\` / \`GNanimates\`) is always appreciated.
- **Commercial Use:** Using my work for commercial purposes (such as paid avatar packs, storefronts, or monetized redistribution) is **not** included by default. If you need commercial rights, please discuss it upfront additional commercial fees may apply.
- **Portfolio Rights:** I retain credit as the creator, and I will **always ask for your permission** before showcasing completed animations/GIFs on my [website archives](https://gnon.top/archives) or social media. If you prefer to keep your commission private, it will stay private.

---

## 7. Conduct & Behavior

I expect basic respect and clear communication throughout the process. I will **not** tolerate:
- Harassment, insults, hostility, or guilt-tripping
- Constant pinging, spamming
- Attempting to bypass payment or filing fraudulent chargebacks

Violating this may result in immediate termination of the commission and being blacklisted from future requests.

---

# Refund Policy

Please review how refunds are handled at each stage of a commission:

### 1. Before Work Has Started
- If you decide to cancel **before** I have started working on your commission, any upfront confirmation payment/deposit will be refunded **100%**.

### 2. After Work Has Started (In Progress)
- If you cancel after work has already begun, any refund will be **partial**, calculated based on the percentage of work not yet completed. Work already done is non-refundable. and you will recive the current state of the project

### 3. After Completion & Delivery
- Once the final preview has been approved, full payment has been sent, and the project files have been delivered, **all sales are final and non-refundable**.

### 4. If I Have to Cancel
- If I am unable to complete your commission due to unforeseen circumstances, burnout, or scheduling issues, I will notify you promptly and issue a **full refund for any uncompleted portion** (or **100%** if no finished work was delivered).

### 5. When Refunds Will Be Denied
Refunds will **not** be granted in the following cases:
- Completed and delivered commissions
- Buyer's remorse after approving the final preview
- Failure to read this Terms of Service before commissioning
- Commissions terminated due to harassment, abuse, or TOS violations

> **Please do not file unauthorized chargebacks.** If there is ever an issue with your commission, message me directly first so we can work it out fairly.

### 6. Ownership After a Refund
- If a commission is canceled and refunded mid-way, the client forfeits all rights to use any WIP animations, scripts, or files shown during the process.
- I retain full ownership of any work already created and may reuse, repurpose, or publicly share non-character-identifying animation tests/assets from it.
`
</script>

<template>
  <ContentPanel :width="64" class="tos-page">
    <section class="gn-section-box tos-box">
      <div class="gn-section-head">
        <div class="gn-head-left">
          <h1 class="gn-head-title">COMMISSION TERMS &amp; REFUND POLICY</h1>
        </div>
        <span class="gn-head-badge">TOS</span>
      </div>

      <MarkdownPage :content="tosMarkdown" />
    </section>
  </ContentPanel>
</template>

<style scoped>
.tos-page {
  padding-top: 1.5rem;
  padding-bottom: 3rem;
}

.tos-box {
  padding: 1.5rem 2rem;
}

@media (max-width: 600px) {
  .tos-box {
    padding: 1.15rem 1.1rem;
  }
}
</style>
