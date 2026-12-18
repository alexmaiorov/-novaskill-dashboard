import { ArrowUpRight, Users, TrendingUp, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import { salesData } from '../../data/salesData'

const metrics = [
  {
    label: 'Тёплые контакты в день',
    value: salesData.periods.august.warm,
    suffix: '',
    icon: Users,
    description: 'Август 2026',
  },
  {
    label: 'Рост входящего потока',
    value: '+91%',
    suffix: '',
    icon: TrendingUp,
    description: 'Июнь — август',
  },
  {
    label: 'Рекомендуемый штат',
    value: '12',
    suffix: 'чел.',
    icon: Users,
    description: 'С резервом 20%',
  },
]


export default function ExecutiveSummary() {
  return (
    <section className="space-y-8">

      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-bold tracking-[0.2em] text-blue-600">
            NOVASKILL
          </div>
          <div className="mt-1 text-xs text-gray-400">
            SALES INTELLIGENCE REPORT
          </div>
        </div>

        <div className="rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-medium text-gray-500">
          Июнь — август 2026
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">

        <div className="flex flex-col justify-center">
          <div className="mb-5 flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            MANAGEMENT RECOMMENDATION
          </div>

          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
            Собственный отдел продаж:
            <span className="text-blue-600"> переходить или нет?</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-500">
            Рост входящего потока, вечерняя концентрация обращений
            и недостаточная скорость человеческой реакции создают
            предпосылки для формирования собственной команды продаж.
          </p>
          <button
            type="button"
            onClick={() =>
                document
                .getElementById('management-insights')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
            className="mt-6 w-fit rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
            Показать рекомендацию
          </button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-between rounded-3xl bg-slate-950 p-7 text-white shadow-xl"
        >
          <div>
            <div className="text-xs font-bold tracking-widest text-slate-400">
              STRATEGIC DECISION
            </div>

            <div className="mt-8 text-3xl font-extrabold">
              ПЕРЕХОДИТЬ
            </div>

            <div className="mt-2 text-lg font-medium text-blue-400">
              Поэтапно
            </div>
          </div>

          <div className="mt-10 border-t border-slate-700 pt-5">
            <div className="text-sm text-slate-400">
                Рекомендуемый штат с резервом 20%
            </div>
            <div className="mt-2 flex items-end gap-2">
              <span className="text-6xl font-bold">12</span>
              <span className="pb-2 text-slate-400">менеджеров</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric, index) => {
          const Icon = metric.icon

          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="text-sm text-slate-500">
                  {metric.label}
                </div>
                <Icon size={20} className="text-blue-600" />
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-slate-900">
                  {metric.value}
                </span>
                <span className="text-sm text-slate-500">
                  {metric.suffix}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-1 text-xs text-slate-400">
                <ArrowUpRight size={14} />
                {metric.description}
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="flex items-center gap-3 rounded-2xl bg-blue-50 p-5">
        <Clock className="shrink-0 text-blue-600" size={22} />
        <p className="text-sm leading-6 text-slate-600">
          Во время запусков поток достигает 420 контактов в день,
          а максимальное значение составляет 690 контактов.
        </p>
      </div>

    </section>
  )
}