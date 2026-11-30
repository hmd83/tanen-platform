<template>
  <div
    :class="[
      'public-dashboard',
      darkMode ? 'public-dashboard--dark' : 'public-dashboard--light',
    ]"
  >
    <!-- Code Entry Screen (when no :code param is in the URL) -->
    <AccountLayout
      v-if="!hasCode"
      :title="$tc('Dashboard', 1)"
      :dashboard-mode="true"
    >
      <v-card-text class="px-6 pb-6 pt-2">
        <v-form @submit.prevent="openCode">
          <v-text-field
            v-model="enteredCode"
            :label="$t('Code')"
            placeholder="ABC123"
            outlined
            dense
            autofocus
            class="mb-2"
            @input="enteredCode = (enteredCode || '').toUpperCase().trim()"
          />
          <v-btn
            type="submit"
            color="primary"
            block
            depressed
            :disabled="!enteredCode || enteredCode.length < 6"
          >
            {{ $tc('Dashboard', 1) }}
          </v-btn>
        </v-form>
        <div class="text-center mt-4 caption">
          <router-link :to="{ name: 'home' }">
            {{ $t('create_dashboard_question') }}
          </router-link>
        </div>
      </v-card-text>
    </AccountLayout>

    <!-- Public Dashboard Viewer -->
    <template v-else>
      <v-app-bar
        flat
        dense
        :dark="darkMode"
        :color="darkMode ? '#1b1b1b' : '#ffffff'"
        class="dashboard-topbar"
      >
        <a href="https://app.tanen.eu/" class="d-flex align-center mr-3">
          <img
            :src="
              dashboard && dashboard.logo_url
                ? dashboard.logo_url
                : '/img/tanen-icon-logo' +
                  (darkMode ? '-white-text' : '') +
                  '.svg'
            "
            alt="Tanen"
            class="dashboard-topbar-logo"
          />
        </a>

        <div class="d-flex flex-column overflow-hidden">
          <div class="d-flex align-center">
            <span class="subtitle-1 font-weight-bold text-truncate">
              {{
                (dashboard && dashboard.name) || $tc('Dashboard', 1)
              }}
            </span>
            <v-chip
              x-small
              outlined
              color="primary"
              class="mx-2 font-weight-bold"
            >
              {{ code }}
            </v-chip>
          </div>
        </div>

        <v-spacer />

        <div class="d-flex align-center">
          <v-btn
            v-if="rotatableHives.length > 1"
            icon
            small
            class="mx-1"
            :title="isPlaying ? 'Pause' : 'Play'"
            @click="togglePlay"
          >
            <v-icon small>{{ isPlaying ? 'mdi-pause' : 'mdi-play' }}</v-icon>
          </v-btn>

          <v-btn
            icon
            small
            class="mx-1"
            :loading="loadingHiveData"
            title="Refresh"
            @click="refreshAll"
          >
            <v-icon small>mdi-refresh</v-icon>
          </v-btn>

          <v-btn
            icon
            small
            class="mx-1"
            :title="darkMode ? 'Light mode' : 'Dark mode'"
            @click="toggleDarkMode"
          >
            <v-icon small>
              {{ darkMode ? 'mdi-weather-sunny' : 'mdi-weather-night' }}
            </v-icon>
          </v-btn>

          <v-btn
            v-if="!mobile"
            icon
            small
            class="mx-1"
            title="Fullscreen"
            @click="toggleFullscreen"
          >
            <v-icon small>
              {{ isFullscreen ? 'mdi-fullscreen-exit' : 'mdi-fullscreen' }}
            </v-icon>
          </v-btn>

          <LocaleChanger class="ml-1" />
        </div>
      </v-app-bar>

      <v-progress-linear
        v-if="rotatableHives.length > 1 && isPlaying"
        :value="rotationProgress"
        color="primary"
        height="3"
        background-opacity="0.15"
      />

      <!-- Initial Loading -->
      <v-container v-if="loadingMeta" class="py-12">
        <div class="d-flex flex-column align-center justify-center py-12">
          <v-progress-circular size="52" color="primary" indeterminate />
        </div>
      </v-container>

      <!-- Error State -->
      <v-container v-else-if="errorMessage" class="py-12">
        <v-row justify="center">
          <v-col cols="12" sm="8" md="6">
            <v-alert type="error" outlined prominent>
              {{ errorMessage }}
            </v-alert>
            <div class="d-flex justify-center mt-4">
              <v-btn
                color="primary"
                outlined
                class="mx-2"
                :to="{ name: 'dashboard-entry' }"
              >
                {{ $t('Code') }}
              </v-btn>
              <v-btn color="primary" depressed class="mx-2" @click="loadMeta">
                <v-icon left small>mdi-refresh</v-icon>
                {{ $t('retry') !== 'retry' ? $t('retry') : 'Retry' }}
              </v-btn>
            </div>
          </v-col>
        </v-row>
      </v-container>

      <!-- Main Dashboard Content -->
      <v-container v-else-if="dashboard" fluid class="px-4 px-md-8 py-4">
        <!-- Hive Selector Strip -->
        <v-card
          outlined
          :dark="darkMode"
          class="mb-4 pa-3 dashboard-card"
        >
          <div
            class="d-flex flex-wrap align-center justify-space-between mb-2"
          >
            <div class="overline font-weight-bold">
              {{ $tc('Hive', 2) }} ({{ hives.length }})
            </div>
            <div class="d-flex align-center caption">
              <v-chip
                x-small
                label
                color="primary"
                text-color="black"
                class="font-weight-medium mx-1"
              >
                {{ intervalLabel }}
              </v-chip>
              <span v-if="lastUpdatedText" class="mx-1 dashboard-muted">
                {{ lastUpdatedText }}
              </span>
            </div>
          </div>

          <div
            v-if="hives.length > 0"
            class="d-flex flex-column align-center"
          >
            <ApiaryPreviewHiveSelector
              class="mb-3"
              :hives="hivesForSelector"
              :hives-selected="selectedHiveIds"
              :hives-editable="allHiveIds"
              :compare-mode="true"
              :dashboard-mode="true"
              :disable-sort-hives="true"
              @select-hive="selectHive($event)"
            />

            <div class="d-flex flex-wrap justify-center">
              <v-chip
                v-for="hive in hives"
                :key="'chip-' + hive.id"
                small
                class="ma-1"
                :color="hive.id === selectedHiveId ? 'primary' : undefined"
                :text-color="hive.id === selectedHiveId ? 'black' : undefined"
                :outlined="hive.id !== selectedHiveId"
                @click="selectHive(hive.id)"
              >
                <v-icon
                  v-if="hive.sensors && hive.sensors.length > 0"
                  left
                  x-small
                  :color="
                    hive.device_online === true || hive.device_online === 1
                      ? 'green'
                      : 'grey'
                  "
                >
                  mdi-circle
                </v-icon>
                {{ hive.name }}
              </v-chip>
            </div>
          </div>
        </v-card>

        <!-- Active Hive Details -->
        <template v-if="selectedHive">
          <!-- Hive Header & KPIs -->
          <v-row class="mb-2" align="stretch">
            <v-col cols="12" :md="showInspectionCard ? 8 : 12">
              <v-card outlined :dark="darkMode" class="pa-4 fill-height dashboard-card">
                <div class="d-flex flex-wrap align-center justify-space-between mb-3">
                  <div>
                    <div class="text-h5 font-weight-bold d-flex align-center">
                      <span>{{ selectedHive.name }}</span>
                      <v-chip
                        v-if="selectedHive.sensors && selectedHive.sensors.length > 0"
                        x-small
                        class="mx-2"
                        :color="isSelectedHiveOnline ? 'green' : 'grey'"
                        dark
                      >
                        <v-icon left x-small>mdi-access-point</v-icon>
                        <template v-if="isSelectedHiveOnline">
                          {{
                            selectedHiveLastMessageText ||
                              ($t('online') !== 'online' ? $t('online') : 'Online')
                          }}
                        </template>
                        <template v-else>
                          {{ $t('offline') }}
                          <span v-if="selectedHiveLastMessageText">
                            ({{ selectedHiveLastMessageText }})
                          </span>
                        </template>
                      </v-chip>
                    </div>
                    <div
                      v-if="activeHiveData && activeHiveData.location_name"
                      class="subtitle-2 dashboard-muted mt-1"
                    >
                      <v-icon x-small class="mr-1">mdi-map-marker</v-icon>
                      {{ activeHiveData.location_name }}
                    </div>
                  </div>

                  <div
                    v-if="rotatableHives.length > 1"
                    class="d-flex align-center"
                  >
                    <v-btn icon small @click="stepHive(-1)">
                      <v-icon>
                        {{ $vuetify.rtl ? 'mdi-chevron-right' : 'mdi-chevron-left' }}
                      </v-icon>
                    </v-btn>
                    <span class="caption mx-1">
                      {{ currentHiveIndex + 1 }} / {{ hives.length }}
                    </span>
                    <v-btn icon small @click="stepHive(1)">
                      <v-icon>
                        {{ $vuetify.rtl ? 'mdi-chevron-left' : 'mdi-chevron-right' }}
                      </v-icon>
                    </v-btn>
                  </div>
                </div>

                <!-- Latest KPI tiles -->
                <v-row v-if="latestKpis.length > 0" dense>
                  <v-col
                    v-for="kpi in latestKpis"
                    :key="kpi.abbr"
                    cols="6"
                    sm="4"
                    md="3"
                  >
                    <div
                      class="kpi-tile pa-3 rounded"
                      :style="{
                        borderTop: '3px solid ' + kpi.color,
                      }"
                    >
                      <div class="caption dashboard-muted text-truncate">
                        {{ kpi.label }}
                      </div>
                      <div class="text-h6 font-weight-bold mt-1">
                        {{ kpi.value }}
                        <span class="caption font-weight-regular">
                          {{ kpi.unit }}
                        </span>
                      </div>
                    </div>
                  </v-col>
                </v-row>
                <div
                  v-else-if="!loadingHiveData"
                  class="caption dashboard-muted py-2"
                >
                  {{ $t('no_chart_data_hive') }}
                </div>
              </v-card>
            </v-col>

            <!-- Latest Inspection Card -->
            <v-col v-if="showInspectionCard" cols="12" md="4">
              <v-card outlined :dark="darkMode" class="pa-4 fill-height dashboard-card">
                <div class="overline font-weight-bold mb-2">
                  {{ $t('Last_check') }}
                </div>
                <div class="d-flex align-center mb-2">
                  <v-icon small class="mr-2" color="primary">
                    mdi-calendar-clock
                  </v-icon>
                  <span class="body-2">
                    {{
                      activeHiveData.last_inspection_date
                        ? momentFormat(activeHiveData.last_inspection_date, 'lll')
                        : '-'
                    }}
                  </span>
                </div>

                <div
                  v-if="
                    activeHiveData.impression !== null &&
                      activeHiveData.impression !== undefined &&
                      activeHiveData.impression !== ''
                  "
                  class="d-flex align-center mb-2"
                >
                  <v-icon
                    small
                    class="mr-2"
                    :color="impressionColor(activeHiveData.impression)"
                  >
                    {{ impressionIcon(activeHiveData.impression) }}
                  </v-icon>
                  <span class="body-2">
                    {{ $t('positive_impression') }}:
                    <strong>{{ activeHiveData.impression }}</strong>
                  </span>
                </div>

                <div v-if="activeHiveData.notes" class="mt-2">
                  <div class="caption dashboard-muted">{{ $t('Note') }}</div>
                  <div class="body-2 mt-1 dashboard-note">
                    {{ activeHiveData.notes }}
                  </div>
                </div>
              </v-card>
            </v-col>
          </v-row>

          <!-- Charts Section -->
          <div v-if="!dashboard.hide_measurements">
            <v-row v-if="loadingHiveData && !activeHiveData">
              <v-col cols="12" class="text-center py-8">
                <v-progress-circular size="40" color="primary" indeterminate />
              </v-col>
            </v-row>

            <v-row v-else-if="hasMeasurements">
              <v-col
                v-if="weightSensorsPresent.length > 0"
                cols="12"
                :lg="tempSensorsPresent.length > 0 ? 6 : 12"
              >
                <v-card outlined :dark="darkMode" class="pa-4 dashboard-card">
                  <div class="overline font-weight-bold mb-2">
                    {{ $t('weight_kg') }}
                  </div>
                  <MeasurementsChartLine
                    :chart-data="weightChartData"
                    :chart-id="'dashboard-weight-' + selectedHive.id"
                    :dark-mode="darkMode"
                    :interval="dashboard.interval || 'week'"
                    :location="'dashboard'"
                    :start-time="activeHiveData.start || ''"
                    :end-time="activeHiveData.end || ''"
                    :size="'large'"
                  />
                </v-card>
              </v-col>

              <v-col
                v-if="tempSensorsPresent.length > 0"
                cols="12"
                :lg="weightSensorsPresent.length > 0 ? 6 : 12"
              >
                <v-card outlined :dark="darkMode" class="pa-4 dashboard-card">
                  <div class="overline font-weight-bold mb-2">
                    {{ $t('t') }}
                  </div>
                  <MeasurementsChartLine
                    :chart-data="tempChartData"
                    :chart-id="'dashboard-temp-' + selectedHive.id"
                    :dark-mode="darkMode"
                    :interval="dashboard.interval || 'week'"
                    :location="'dashboard'"
                    :start-time="activeHiveData.start || ''"
                    :end-time="activeHiveData.end || ''"
                    :size="'large'"
                  />
                </v-card>
              </v-col>

              <v-col
                v-for="sensor in otherSensorsBeforeNetWeight"
                :key="'other-pre-' + sensor"
                cols="12"
                lg="6"
              >
                <v-card outlined :dark="darkMode" class="pa-4 dashboard-card">
                  <div class="overline font-weight-bold mb-2">
                    {{ getSensorLabel(sensor) }}
                  </div>
                  <MeasurementsChartLine
                    :chart-data="otherChartsData[sensor]"
                    :chart-id="'dashboard-' + sensor + '-' + selectedHive.id"
                    :dark-mode="darkMode"
                    :interval="dashboard.interval || 'week'"
                    :location="'dashboard'"
                    :start-time="activeHiveData.start || ''"
                    :end-time="activeHiveData.end || ''"
                    :size="'large'"
                  />
                </v-card>
              </v-col>

              <v-col v-if="hasNetWeight" cols="12" lg="6">
                <v-card outlined :dark="darkMode" class="pa-4 dashboard-card">
                  <div class="overline font-weight-bold mb-2">
                    {{ $t('net_weight_kg') }}
                  </div>
                  <MeasurementsChartLine
                    :chart-data="netWeightChartData"
                    :chart-id="'dashboard-net-weight-' + selectedHive.id"
                    :dark-mode="darkMode"
                    :interval="dashboard.interval || 'week'"
                    :location="'dashboard'"
                    :start-time="activeHiveData.start || ''"
                    :end-time="activeHiveData.end || ''"
                    :size="'large'"
                  />
                </v-card>
              </v-col>

              <v-col
                v-for="sensor in otherSensorsAfterNetWeight"
                :key="'other-post-' + sensor"
                cols="12"
                lg="6"
              >
                <v-card outlined :dark="darkMode" class="pa-4 dashboard-card">
                  <div class="overline font-weight-bold mb-2">
                    {{ getSensorLabel(sensor) }}
                  </div>
                  <MeasurementsChartLine
                    :chart-data="otherChartsData[sensor]"
                    :chart-id="'dashboard-' + sensor + '-' + selectedHive.id"
                    :dark-mode="darkMode"
                    :interval="dashboard.interval || 'week'"
                    :location="'dashboard'"
                    :start-time="activeHiveData.start || ''"
                    :end-time="activeHiveData.end || ''"
                    :size="'default'"
                  />
                </v-card>
              </v-col>
            </v-row>

            <v-card
              v-else-if="!loadingHiveData"
              outlined
              :dark="darkMode"
              class="pa-8 text-center dashboard-card"
            >
              <v-icon large color="grey" class="mb-2">mdi-chart-line</v-icon>
              <div class="body-1 dashboard-muted">
                {{ $t('no_chart_data_hive') }}
              </div>
            </v-card>
          </div>
        </template>
      </v-container>
    </template>
  </div>
</template>

<script>
import Api from '@api/Api'
import ApiaryPreviewHiveSelector from '@components/apiary-preview-hive-selector.vue'
import LocaleChanger from '@components/locale-changer.vue'
import MeasurementsChartLine from '@components/measurements/measurements-chart-line.vue'
import AccountLayout from '@layouts/account.vue'
import { momentFormat, momentFromNow } from '@mixins/momentMixin'
import { sensorMixin } from '@mixins/sensorMixin'

export default {
  components: {
    AccountLayout,
    ApiaryPreviewHiveSelector,
    LocaleChanger,
    MeasurementsChartLine,
  },
  mixins: [momentFormat, momentFromNow, sensorMixin],
  data() {
    return {
      enteredCode: '',
      dashboard: null,
      hives: [],
      hiveDataById: {},
      selectedHiveId: null,
      loadingMeta: false,
      loadingHiveData: false,
      errorMessage: null,
      darkMode: true,
      isPlaying: true,
      isFullscreen: false,
      rotationProgress: 0,
      rotationTimer: null,
      refreshTimer: null,
      lastUpdatedAt: null,
    }
  },
  computed: {
    code() {
      const raw = this.$route.params.code || this.$route.params.id || ''
      return raw ? String(raw).trim().toUpperCase() : ''
    },
    hasCode() {
      return this.code.length > 0
    },
    mobile() {
      return this.$vuetify.breakpoint.mobile
    },
    hivesForSelector() {
      return this.hives.map((hive) => ({
        ...hive,
        owner: true,
      }))
    },
    selectedHiveIds() {
      return this.selectedHiveId ? [this.selectedHiveId] : []
    },
    allHiveIds() {
      return this.hives.map((h) => h.id)
    },
    rotatableHives() {
      if (!this.dashboard) return []
      if (this.dashboard.show_all) {
        return this.hives
      }
      const withSensors = this.hives.filter(
        (h) => Array.isArray(h.sensors) && h.sensors.length > 0
      )
      return withSensors.length > 0 ? withSensors : this.hives
    },
    selectedHive() {
      return (
        this.hives.find((h) => h.id === this.selectedHiveId) ||
        this.hives[0] ||
        null
      )
    },
    currentHiveIndex() {
      if (!this.selectedHive) return 0
      return this.hives.findIndex((h) => h.id === this.selectedHive.id)
    },
    activeHiveData() {
      if (!this.selectedHive) return null
      return this.hiveDataById[this.selectedHive.id] || null
    },
    isSelectedHiveOnline() {
      const online =
        this.activeHiveData && this.activeHiveData.device_online !== undefined
          ? this.activeHiveData.device_online
          : this.selectedHive
          ? this.selectedHive.device_online
          : false
      return online === true || online === 1 || online === '1'
    },
    selectedHiveLastMessage() {
      return (
        (this.activeHiveData && this.activeHiveData.last_message_received) ||
        (this.selectedHive && this.selectedHive.last_message_received) ||
        null
      )
    },
    selectedHiveLastMessageText() {
      if (!this.selectedHiveLastMessage) return ''
      return this.momentFromNow(this.selectedHiveLastMessage, true)
    },
    hasMeasurements() {
      return (
        this.activeHiveData &&
        Array.isArray(this.activeHiveData.measurements) &&
        this.activeHiveData.measurements.length > 0
      )
    },
    showInspectionCard() {
      return (
        this.dashboard &&
        Boolean(this.dashboard.show_inspections) &&
        this.activeHiveData &&
        Boolean(
          this.activeHiveData.last_inspection_date ||
            this.activeHiveData.impression ||
            this.activeHiveData.notes
        )
      )
    },
    sensorMeasurementMap() {
      const map = {}
      if (
        this.dashboard &&
        Array.isArray(this.dashboard.sensormeasurements)
      ) {
        this.dashboard.sensormeasurements.forEach((m) => {
          map[m.abbreviation] = m
        })
      }
      return map
    },
    presentMeasurementKeys() {
      if (!this.hasMeasurements) return []
      const keys = new Set()
      this.activeHiveData.measurements.forEach((row) => {
        Object.keys(row).forEach((k) => {
          if (k !== 'time' && row[k] !== null && row[k] !== undefined) {
            keys.add(k)
          }
        })
      })
      return Array.from(keys)
    },
    tempSensorsPresent() {
      return this.DASHBOARD_TEMP_SENSORS.filter((k) =>
        this.presentMeasurementKeys.includes(k)
      )
    },
    weightSensorsPresent() {
      return this.DASHBOARD_WEIGHT_SENSORS.filter((k) =>
        this.presentMeasurementKeys.includes(k)
      )
    },
    tempChartData() {
      return this.buildChartData(this.tempSensorsPresent)
    },
    weightChartData() {
      return this.buildChartData(this.weightSensorsPresent)
    },
    otherChartsData() {
      const map = {}
      this.otherSensorsPresent.forEach((sensor) => {
        map[sensor] = this.buildChartData([sensor])
      })
      return map
    },
    otherSensorsPresent() {
      const allowedOther = [
        'h',
        'p',
        'l',
        's_tot',
        's_spl',
        'bc_tot',
        'bc_i',
        'bc_o',
      ]
      return allowedOther.filter((k) => {
        if (!this.presentMeasurementKeys.includes(k)) return false
        const meta = this.sensorMeasurementMap[k]
        return meta && meta.show_in_charts === 1
      })
    },
    otherSensorsBeforeNetWeight() {
      return this.otherSensorsPresent.slice(0, 1)
    },
    otherSensorsAfterNetWeight() {
      return this.otherSensorsPresent.slice(1)
    },
    netWeightPoints() {
      if (!this.hasMeasurements) return []
      const rows = this.activeHiveData.measurements

      if (this.presentMeasurementKeys.includes('net_weight_kg')) {
        return rows.map((row) => ({
          x: row.time,
          y:
            row.net_weight_kg !== null &&
            row.net_weight_kg !== undefined &&
            !isNaN(Number(row.net_weight_kg))
              ? Math.round(Number(row.net_weight_kg) * 100) / 100
              : null,
        }))
      }

      const sourceKey = this.presentMeasurementKeys.includes(
        'weight_kg_corrected'
      )
        ? 'weight_kg_corrected'
        : this.presentMeasurementKeys.includes('weight_kg')
        ? 'weight_kg'
        : null

      if (!sourceKey) return []

      let baseline = null
      for (let i = 0; i < rows.length; i++) {
        const val = rows[i][sourceKey]
        if (val !== null && val !== undefined && !isNaN(Number(val))) {
          baseline = Number(val)
          break
        }
      }
      if (baseline === null) return []

      return rows.map((row) => {
        const val = row[sourceKey]
        return {
          x: row.time,
          y:
            val !== null && val !== undefined && !isNaN(Number(val))
              ? Math.round((Number(val) - baseline) * 100) / 100
              : null,
        }
      })
    },
    hasNetWeight() {
      return this.netWeightPoints.some((pt) => pt.y !== null)
    },
    netWeightChartData() {
      const meta = this.sensorMeasurementMap.net_weight_kg || {}
      const unit = meta.unit && meta.unit !== '-' ? meta.unit : 'kg'
      const sensorName = this.$i18n.t('net_weight_kg')
      const color = meta.hex_color ? '#' + meta.hex_color : '#FCBB5A'
      return {
        labels: [],
        datasets: [
          {
            id: meta.id || 'net_weight_kg',
            abbr: 'net_weight_kg',
            fill: false,
            borderColor: color,
            backgroundColor: color,
            borderRadius: 2,
            label: sensorName + (unit ? ' (' + unit + ')' : ''),
            name: sensorName,
            unit,
            data: this.netWeightPoints,
            spanGaps:
              this.dashboard &&
              (this.dashboard.interval === 'hour' ||
                this.dashboard.interval === 'day'),
          },
        ],
      }
    },
    latestKpis() {
      if (!this.hasMeasurements) return []
      const preferredOrder = [
        'weight_kg_corrected',
        'weight_kg',
        't_0',
        't_i',
        't',
        't_1',
        'h',
        'temperature',
        'p',
        'bv',
      ]
      const rows = this.activeHiveData.measurements
      const kpis = []
      const seenGroup = new Set()

      preferredOrder.forEach((abbr) => {
        if (!this.presentMeasurementKeys.includes(abbr)) return
        // Avoid duplicating weight_kg if weight_kg_corrected already shown
        if (abbr === 'weight_kg' && seenGroup.has('weight')) return
        let latestVal = null
        for (let i = rows.length - 1; i >= 0; i--) {
          const val = rows[i][abbr]
          if (val !== null && val !== undefined && !isNaN(Number(val))) {
            latestVal = Number(val)
            break
          }
        }
        if (latestVal === null) return
        if (abbr === 'weight_kg_corrected' || abbr === 'weight_kg') {
          seenGroup.add('weight')
        }
        const meta = this.sensorMeasurementMap[abbr] || {}
        const unit =
          meta.unit && meta.unit !== '-' ? meta.unit : ''
        const color = meta.hex_color ? '#' + meta.hex_color : '#F29100'
        kpis.push({
          abbr,
          label: this.getSensorLabel(abbr),
          value: Math.round(latestVal * 10) / 10,
          unit,
          color,
        })
      })
      if (this.hasNetWeight) {
        let latestNet = null
        for (let i = this.netWeightPoints.length - 1; i >= 0; i--) {
          if (this.netWeightPoints[i].y !== null) {
            latestNet = this.netWeightPoints[i].y
            break
          }
        }
        if (latestNet !== null) {
          const meta = this.sensorMeasurementMap.net_weight_kg || {}
          const unit = meta.unit && meta.unit !== '-' ? meta.unit : 'kg'
          const color = meta.hex_color ? '#' + meta.hex_color : '#FCBB5A'
          const rounded = Math.round(latestNet * 100) / 100
          const formatted = (rounded > 0 ? '+' : '') + rounded
          kpis.splice(Math.min(1, kpis.length), 0, {
            abbr: 'net_weight_kg',
            label: this.$i18n.t('net_weight_kg'),
            value: formatted,
            unit,
            color,
          })
        }
      }
      return kpis.slice(0, 8)
    },
    intervalLabel() {
      const interval = (this.dashboard && this.dashboard.interval) || 'week'
      const map = {
        hour: this.$i18n.t('Hour'),
        day: this.$i18n.tc('Day', 1),
        week: this.$i18n.t('week'),
        month: this.$i18n.t('month'),
        year: this.$i18n.t('year'),
      }
      return map[interval] || interval
    },
    lastUpdatedText() {
      if (!this.lastUpdatedAt) return ''
      return this.$moment(this.lastUpdatedAt).format('HH:mm')
    },
  },
  created() {
    this.$vuetify.theme.dark = this.darkMode
    if (this.hasCode) {
      this.loadMeta()
    }
  },
  mounted() {
    document.addEventListener('fullscreenchange', this.onFullscreenChange)
  },
  beforeDestroy() {
    this.stopTimers()
    document.removeEventListener('fullscreenchange', this.onFullscreenChange)
    this.$vuetify.theme.dark = false
  },
  methods: {
    openCode() {
      if (!this.enteredCode || this.enteredCode.length < 6) return
      this.$router.push({
        name: 'dashboard',
        params: { code: this.enteredCode.trim().toUpperCase() },
      })
    },
    async loadMeta() {
      this.loadingMeta = true
      this.errorMessage = null
      this.stopTimers()

      try {
        const response = await Api.readRequest('/dashboard/', this.code)
        const data = response && response.data
        if (!data || !Array.isArray(data.hives)) {
          this.errorMessage = this.$i18n.tc('Error', 1) + ': Dashboard not found'
          this.loadingMeta = false
          return
        }

        this.dashboard = data
        this.hives = data.hives
        this.hiveDataById = {}
        this.lastUpdatedAt = new Date()

        const initialList = this.rotatableHives
        if (initialList.length > 0) {
          this.selectedHiveId = initialList[0].id
          await this.loadHiveData(this.selectedHiveId)
        }

        this.startTimers()
      } catch (error) {
        if (error.response && error.response.status === 422) {
          this.errorMessage =
            this.$i18n.t('Code') + ' "' + this.code + '" not found.'
        } else if (error.response && error.response.status === 404) {
          this.errorMessage = 'Dashboard "' + this.code + '" has no hives.'
        } else {
          this.errorMessage =
            this.$i18n.tc('Error', 1) + ': Unable to load dashboard.'
        }
      } finally {
        this.loadingMeta = false
      }
    },
    async loadHiveData(hiveId, force = false) {
      if (!hiveId) return
      if (!force && this.hiveDataById[hiveId]) return

      this.loadingHiveData = true
      try {
        const response = await Api.readRequest(
          '/dashboard/' + this.code + '?hive_id=' + hiveId
        )
        const payload = response && response.data
        if (payload && Array.isArray(payload.hives) && payload.hives.length > 0) {
          this.$set(this.hiveDataById, hiveId, payload.hives[0])
          this.lastUpdatedAt = new Date()
        }
      } catch (error) {
        console.log('Dashboard hive load error:', error)
      } finally {
        this.loadingHiveData = false
      }
    },
    async selectHive(hiveId) {
      this.selectedHiveId = hiveId
      this.rotationProgress = 0
      await this.loadHiveData(hiveId)
    },
    stepHive(delta) {
      if (this.hives.length <= 1) return
      const idx = this.currentHiveIndex
      const nextIdx = (idx + delta + this.hives.length) % this.hives.length
      this.selectHive(this.hives[nextIdx].id)
    },
    async refreshAll() {
      if (!this.selectedHiveId) {
        await this.loadMeta()
        return
      }
      await this.loadHiveData(this.selectedHiveId, true)
    },
    startTimers() {
      this.stopTimers()
      const speedSec = Math.max(
        5,
        Number((this.dashboard && this.dashboard.speed) || 30)
      )
      const tickMs = 500
      const stepPct = (100 * tickMs) / (speedSec * 1000)

      if (this.rotatableHives.length > 1) {
        this.rotationTimer = setInterval(() => {
          if (!this.isPlaying) return
          this.rotationProgress += stepPct
          if (this.rotationProgress >= 100) {
            this.rotationProgress = 0
            const list = this.rotatableHives
            const cur = list.findIndex((h) => h.id === this.selectedHiveId)
            const next = list[(cur + 1) % list.length]
            if (next) {
              this.selectHive(next.id)
            }
          }
        }, tickMs)
      }

      // Periodically refresh cached hive data every 5 minutes
      this.refreshTimer = setInterval(() => {
        this.hiveDataById = {}
        if (this.selectedHiveId) {
          this.loadHiveData(this.selectedHiveId, true)
        }
      }, 300000)
    },
    stopTimers() {
      if (this.rotationTimer) {
        clearInterval(this.rotationTimer)
        this.rotationTimer = null
      }
      if (this.refreshTimer) {
        clearInterval(this.refreshTimer)
        this.refreshTimer = null
      }
    },
    togglePlay() {
      this.isPlaying = !this.isPlaying
    },
    toggleDarkMode() {
      this.darkMode = !this.darkMode
      this.$vuetify.theme.dark = this.darkMode
    },
    toggleFullscreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {})
      } else {
        document.exitFullscreen().catch(() => {})
      }
    },
    onFullscreenChange() {
      this.isFullscreen = Boolean(document.fullscreenElement)
    },
    getSensorLabel(abbr) {
      const defs =
        (this.activeHiveData && this.activeHiveData.sensorDefinitions) || {}
      if (defs[abbr] && defs[abbr].name) {
        return defs[abbr].name
      }
      const translated = this.$i18n.t(abbr)
      if (translated && translated !== abbr) {
        return translated
      }
      const meta = this.sensorMeasurementMap[abbr]
      return (meta && meta.name) || abbr
    },
    buildChartData(quantities) {
      const data = {
        labels: [],
        datasets: [],
      }
      if (!this.hasMeasurements) return data

      quantities.forEach((quantity) => {
        const mT = this.sensorMeasurementMap[quantity]
        if (!mT || mT.show_in_charts !== 1) return

        const sensorName = this.getSensorLabel(quantity)
        const unit = mT.unit && mT.unit !== '-' ? mT.unit : ''
        const sensorLabel = sensorName + (unit ? ' (' + unit + ')' : '')
        const color = mT.hex_color ? '#' + mT.hex_color : '#F29100'

        data.datasets.push({
          id: mT.id,
          abbr: mT.abbreviation,
          fill: false,
          borderColor: color,
          backgroundColor: color,
          borderRadius: 2,
          label: sensorLabel.replace(/^0/, ''),
          name: sensorName,
          unit,
          data: [],
          spanGaps:
            this.dashboard.interval === 'hour' ||
            this.dashboard.interval === 'day',
        })
      })

      this.activeHiveData.measurements.forEach((measurement) => {
        data.datasets.forEach((dataset) => {
          dataset.data.push({
            x: measurement.time,
            y: measurement[dataset.abbr],
          })
        })
      })

      return data
    },
    impressionIcon(impression) {
      const num = Number(impression)
      if (num >= 3) return 'mdi-emoticon-happy-outline'
      if (num === 2) return 'mdi-emoticon-neutral-outline'
      return 'mdi-emoticon-sad-outline'
    },
    impressionColor(impression) {
      const num = Number(impression)
      if (num >= 3) return 'green'
      if (num === 2) return 'amber'
      return 'red'
    },
  },
}
</script>

<style lang="scss" scoped>
.public-dashboard {
  min-height: 100vh;
  transition: background-color 0.2s ease;

  &--dark {
    background-color: #121212;
    color: #f5f5f5;
  }

  &--light {
    background-color: #f6f5f2;
    color: #242424;
  }
}

.dashboard-topbar {
  border-bottom: 1px solid rgba(128, 128, 128, 0.2);
}

.dashboard-topbar-logo {
  height: 30px;
  width: auto;
}

.dashboard-card {
  border-radius: 8px;
}

.dashboard-muted {
  opacity: 0.72;
}

.kpi-tile {
  background-color: rgba(128, 128, 128, 0.1);
}

.dashboard-note {
  white-space: pre-wrap;
  word-break: break-word;
}
</style>
