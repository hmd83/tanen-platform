<template>
  <div>
    <div id="beeBox">
      <div
        v-for="bee in nrOfBees"
        :id="'bee' + bee"
        :key="'b' + bee"
        :class="mobile ? 'bee--mobile' : ''"
      ></div>
    </div>
    <div
      class="d-flex justify-space-between align-center dashboard-controls ma-2"
    >
      <v-spacer />
      <div class="d-flex justify-end align-center">
        <LocaleChanger></LocaleChanger>
      </div>
    </div>
    <v-card class="account-card d-flex flex-column align-center">
      <div v-if="!dashboardMode" class="mt-4">
        <a href="/"
          ><img
            v-cloak
            class="account-logo ml-n1"
            src="/img/tanen-icon-logo.svg"
            alt="Tanen"
        /></a>
      </div>

      <div
        v-if="dashboardMode"
        class="my-4 d-flex flex-column align-center justify-center"
      >
        <a href="/"
          ><img
            v-cloak
            class="dashboard-logo ml-n1"
            :src="
              '/img/tanen-icon-logo' +
                (darkMode ? '-white-text' : '') +
                '.svg'
            "
            alt="Tanen"
        /></a>
        <div
          class="text-h3 overline roboto-condensed font-weight-light"
          v-text="$tc('Dashboard', 1)"
        ></div>
      </div>
      <v-card-title class="account-title mb-n2">{{ title }}</v-card-title>
      <slot></slot>
      <div class="caption text-center px-4 pb-3 pt-1" style="opacity: 0.78;">
        <a href="#" @click.prevent="showLegal = true">
          {{
            $i18n.locale === 'ar' ||
            ($i18n.locale && $i18n.locale.toLowerCase().startsWith('ar-'))
              ? 'الترخيص والمصدر المفتوح (AGPLv3)'
              : 'Open Source & License (AGPLv3)'
          }}
        </a>
      </div>
    </v-card>
    <LegalNoticeDialog v-model="showLegal" />
  </div>
</template>

<script>
import LegalNoticeDialog from '@components/legal-notice-dialog.vue'
import LocaleChanger from '@components/locale-changer.vue'

export default {
  components: {
    LegalNoticeDialog,
    LocaleChanger,
  },
  props: {
    title: {
      type: String,
      required: false,
      default: '',
    },
    dashboardMode: {
      type: Boolean,
      required: false,
      default: false,
    },
  },
  data() {
    return {
      assetsUrl:
        process.env.VUE_APP_ASSETS_URL ||
        process.env.VUE_APP_ASSETS_URL_FALLBACK,
      nrOfBees: 4,
      darkMode: false,
      showLegal: false,
    }
  },
  computed: {
    mobile() {
      return this.$vuetify.breakpoint.mobile
    },
  },
  created() {
    if (this.dashboardMode) {
      this.darkMode = true
    }
    this.$vuetify.theme.dark = this.darkMode
  },
}
</script>

<style lang="scss" scoped>
.account-card {
  width: 90%;
  margin: 40px auto;
  overflow: hidden;
  @include for-tablet-portrait-up {
    width: 380px;
    margin: 6% auto;
  }
}
.account-logo {
  width: 300px;
}

.dashboard-logo {
  width: 400px;
}

.account-title {
  width: 100%;
  font-size: 18px;
  @include for-phone-only {
    font-size: 16px;
  }
}

#beeBox {
  position: absolute;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}
#bee1,
#bee2,
#bee3,
#bee4 {
  position: absolute;
  width: 24px;
  height: 24px;
  background-image: url('/img/logo.svg');
  background-repeat: no-repeat;
  background-position: center;
  background-size: contain;
}
#bee1 {
  animation: beeAnimation1 11s linear infinite, rotateBee1 11s linear infinite;
  &.bee--mobile {
    animation: beeAnimation1 5s linear infinite, rotateBee1 5s linear infinite;
  }
}
#bee2 {
  width: 30px;
  height: 30px;
  animation: beeAnimation2 8s linear infinite,
    rotateBee2 8s cubic-bezier(0.02, 0.01, 0.31, 1) infinite;
  &.bee--mobile {
    animation: beeAnimation2 3s linear infinite,
      rotateBee2 3s cubic-bezier(0.02, 0.01, 0.31, 1) infinite;
  }
}
#bee3 {
  width: 20px;
  height: 20px;
  animation: beeAnimation3 12s linear infinite, rotateBee3 4s linear infinite;
  &.bee--mobile {
    animation: beeAnimation3 6s linear infinite, rotateBee3 2s linear infinite;
  }
}
#bee4 {
  animation: beeAnimation4 10s linear infinite,
    rotateBee4 5s cubic-bezier(0.02, 0.01, 0.31, 1) infinite;
  &.bee--mobile {
    animation: beeAnimation4 4s linear infinite,
      rotateBee4 2s cubic-bezier(0.02, 0.01, 0.31, 1) infinite;
  }
}

@keyframes beeAnimation1 {
  0% {
    top: 0%;
    left: -5%;
  }
  50% {
    top: 6%;
    left: 55%;
  }
  100% {
    top: 3%;
    left: 110%;
  }
}
@keyframes beeAnimation2 {
  0% {
    top: 20%;
    left: -20%;
  }
  75% {
    top: 45%;
    left: 80%;
  }
  76% {
    top: 45%;
    left: 82%;
  }
  100% {
    top: 35%;
    left: 110%;
  }
}
@keyframes beeAnimation3 {
  0% {
    top: 60%;
    left: -5%;
  }
  100% {
    top: 62%;
    left: 110%;
  }
}
@keyframes beeAnimation4 {
  0% {
    top: 78%;
    left: 105%;
  }
  100% {
    top: 73%;
    left: -10%;
  }
}
@keyframes rotateBee1 {
  0% {
    transform: rotate(-12deg);
  }
  50% {
    transform: rotate(12deg);
  }
  100% {
    transform: rotate(-8deg);
  }
}
@keyframes rotateBee2 {
  0% {
    transform: rotate(10deg);
  }
  74% {
    transform: rotate(-14deg);
  }
  77% {
    transform: rotate(8deg);
  }
  100% {
    transform: rotate(-6deg);
  }
}
@keyframes rotateBee3 {
  0% {
    transform: rotate(-10deg);
  }
  50% {
    transform: rotate(10deg);
  }
  100% {
    transform: rotate(-10deg);
  }
}
@keyframes rotateBee4 {
  0% {
    transform: rotate(12deg);
  }
  60% {
    transform: rotate(-12deg);
  }
  100% {
    transform: rotate(12deg);
  }
}
</style>
