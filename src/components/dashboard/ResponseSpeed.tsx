import {
  Clock,
  Timer,
  Zap,
  Bot,
  TrendingUp,
} from 'lucide-react'

import { salesData } from '../../data/salesData'


export default function ResponseSpeed({
    embedded = false,
    }: {
    embedded?: boolean
    }) {
  const response = salesData.response

  const metrics = [
    {
        title: 'Первое касание за 15 минут',
        value: response.within15min,
        description: 'Обращения, получившие ответ от менеджера',
        color: 'bg-orange-500',
        textColor: 'text-orange-600',
        bgColor: 'bg-orange-50',
        icon: Timer,
    },
    {
        title: 'Первое касание за 3 часа',
        value: response.within3hours,
        description: 'Обращения, получившие ответ от менеджера',
        color: 'bg-blue-600',
        textColor: 'text-blue-600',
        bgColor: 'bg-blue-50',
        icon: Clock,
    },
    {
      title: 'Автоматизация',
      value: response.automationFirst,
      description: 'Первичная обработка обращений',
      color: 'bg-emerald-500',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      icon: Bot,
    },
  ]

  return (
    <section>
      {!embedded && (  
        <div className="mb-8">
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-blue-600">
            <Zap size={17} />
            Эффективность обработки
            </div>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
            Скорость реакции
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
            Анализ времени обработки входящих обращений
            и уровня автоматизации первичных процессов.
            </p>
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2">

        {/* Медианное время */}

        <div className="rounded-2xl bg-slate-900 p-6 text-white">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <Clock size={18} />
            Медианное время до первого касания
          </div>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-4xl font-extrabold tracking-tight md:text-5xl">
              {response.median}
            </span>
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
            <TrendingUp size={16} />
            Половина обращений получает ответ быстрее этого срока
          </div>
        </div>

        {/* Автоматизация */}

        <div className="rounded-2xl bg-emerald-50 p-6">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
            <Bot size={18} className="text-emerald-600" />
            Автоматизация первичной обработки
          </div>

          <div className="mt-6 flex items-baseline gap-2">
            <span className="text-5xl font-extrabold tracking-tight text-slate-900">
              {response.automationFirst}%
            </span>
          </div>

          <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-emerald-100">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-700"
              style={{ width: `${response.automationFirst}%` }}
            />
          </div>

          <p className="mt-3 text-sm text-slate-500">
            Первичные процессы, выполняемые автоматически
          </p>
        </div>
      </div>

      {/* Скорость обработки */}

      <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-6">

        <div className="mb-7">
          <h3 className="text-lg font-bold text-slate-900">
            Скорость первого касания менеджера
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Доля обращений, на которые менеджер ответил в указанный срок
          </p>
        </div>

        <div className="space-y-7">

          {metrics.map((metric) => {
            const Icon = metric.icon

            return (
              <div key={metric.title}>

                <div className="mb-3 flex items-center justify-between gap-4">

                  <div className="flex items-center gap-3">
                    <div className={`rounded-xl p-2.5 ${metric.bgColor}`}>
                      <Icon
                        size={19}
                        className={metric.textColor}
                      />
                    </div>

                    <div>
                      <div className="text-sm font-bold text-slate-800">
                        {metric.title}
                      </div>

                      <div className="mt-1 text-xs text-slate-400">
                        {metric.description}
                      </div>
                    </div>
                  </div>

                  <div className={`text-2xl font-extrabold ${metric.textColor}`}>
                    {metric.value}%
                  </div>

                </div>

                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${metric.color} transition-all duration-700`}
                    style={{ width: `${metric.value}%` }}
                  />
                </div>

              </div>
            )
          })}

        </div>
      </div>

        <div className="mt-5 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-slate-600">
        Автоматизация запускается первой в 65% случаев, но это не означает,
        что обращение уже обработал менеджер. Первое касание менеджера получают
        только 6% обращений в течение 15 минут и 34% — в течение 3 часов.
        </div>

    </section>
  )
}