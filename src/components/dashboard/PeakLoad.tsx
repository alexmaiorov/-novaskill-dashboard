import {
  Activity,
  TrendingUp,
  Flame,
  CalendarDays,
} from 'lucide-react'

import { salesData } from '../../data/salesData'


export default function PeakLoad({
    embedded = false,
    }: {
    embedded?: boolean
    }) {
  const peak = salesData.peak

  const averagePercentage = Math.round(
    (peak.average / peak.maximum) * 100
  )

  return (
    <section>
      {/* Заголовок */}
        {!embedded && (
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-orange-600">
          <Activity size={17} />
          Анализ нагрузки
        </div>

        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
          Пиковые нагрузки
        </h2>

        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
          Анализ интенсивности входящего потока и максимальной
          нагрузки на систему обработки обращений.
        </p>
      </div>
        )}
      {/* Основные показатели */}

      <div className="grid gap-4 sm:grid-cols-3">

        <div className="rounded-2xl bg-orange-50 p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <TrendingUp size={18} className="text-orange-500" />
            Средний пик
          </div>

          <div className="mt-4 text-4xl font-extrabold text-slate-900">
            {peak.average}
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Обращений
          </p>
        </div>

        <div className="rounded-2xl bg-red-50 p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <Flame size={18} className="text-red-500" />
            Максимальный пик
          </div>

          <div className="mt-4 text-4xl font-extrabold text-slate-900">
            {peak.maximum}
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Обращений
          </p>
        </div>

        <div className="rounded-2xl bg-blue-50 p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <Activity size={18} className="text-blue-600" />
            Горячие заявки
          </div>

          <div className="mt-4 text-4xl font-extrabold text-slate-900">
            {peak.hotMaximum}
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Максимальное количество
          </p>
        </div>

      </div>

      {/* Сравнение нагрузки */}

      <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-6">

        <h3 className="text-lg font-bold text-slate-900">
          Интенсивность входящего потока
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Сравнение среднего и максимального пиковых значений
        </p>

        <div className="mt-8 space-y-8">

          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">
                Средний пиковый поток
              </span>

              <span className="text-sm font-bold text-orange-600">
                {peak.average}
              </span>
            </div>

            <div className="h-4 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-orange-400 transition-all duration-700"
                style={{ width: `${averagePercentage}%` }}
              />
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">
                Максимальный пиковый поток
              </span>

              <span className="text-sm font-bold text-red-600">
                {peak.maximum}
              </span>
            </div>

            <div className="h-4 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full w-full rounded-full bg-red-500 transition-all duration-700"
              />
            </div>
          </div>

        </div>

        <div className="mt-6 flex justify-between border-t border-slate-100 pt-4 text-xs text-slate-400">
          <span>0 обращений</span>
          <span>{peak.maximum} обращений</span>
        </div>

      </div>

      {/* Информационный блок */}

      <div className="mt-5 flex items-start gap-3 rounded-xl bg-orange-50 p-5">

        <CalendarDays
          size={20}
          className="mt-0.5 shrink-0 text-orange-600"
        />

        <div>
          <div className="font-bold text-slate-800">
            Рекомендация по планированию ресурсов
          </div>

          <p className="mt-1 text-sm leading-6 text-slate-600">
            Максимальная нагрузка существенно превышает средний
            пиковый поток. При планировании работы отдела необходимо
            предусмотреть резерв производительности для обработки
            повышенного количества обращений.
          </p>
        </div>

      </div>

    </section>
  )
}