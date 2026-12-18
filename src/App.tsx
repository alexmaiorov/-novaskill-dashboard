import { TrendingUp, Zap, Users } from 'lucide-react'

import ExecutiveSummary from './components/dashboard/ExecutiveSummary'
import TrafficTrend from './components/dashboard/TrafficTrend'
import ConversionAnalysis from './components/dashboard/ConversionAnalysis'
import ResponseSpeed from './components/dashboard/ResponseSpeed'
import PeakLoad from './components/dashboard/PeakLoad'
import TeamAnalytics from './components/dashboard/TeamAnalytics'
import WorkloadCalculator from './components/dashboard/WorkloadCalculator'
import ManagementInsights from './components/dashboard/ManagementInsights'
import SectionHeader from './components/dashboard/SectionHeader'

function App() {
  return (
    <main className="min-h-screen bg-[#f5f7fb] px-5 py-8 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl space-y-14">
        <ExecutiveSummary />

        <section className="space-y-8">
          <SectionHeader
            icon={TrendingUp}
            eyebrow="Входящий поток"
            title="Поток и конверсия обращений"
            description="Динамика обращений за три месяца и этапы воронки по типам клиентов."
          />

          <TrafficTrend embedded />
          <ConversionAnalysis embedded />
        </section>

        <section className="space-y-8">
          <SectionHeader
            icon={Zap}
            eyebrow="Эффективность и нагрузка"
            title="Скорость реакции и пиковые нагрузки"
            description="Время до первого касания менеджера, автоматизация и пиковые значения потока."
          />

          <ResponseSpeed embedded />
          <PeakLoad embedded />
        </section>

        <section className="space-y-8">
          <SectionHeader
            icon={Users}
            eyebrow="Команда и ресурсы"
            title="Команда и расчёт штата"
            description="Текущая численность подрядчика, активность менеджеров и калькулятор нагрузки."
          />

          <TeamAnalytics embedded />
          <WorkloadCalculator embedded />
        </section>

        <ManagementInsights />
      </div>
    </main>
  )
}

export default App