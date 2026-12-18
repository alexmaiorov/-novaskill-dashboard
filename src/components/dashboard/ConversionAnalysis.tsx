import { useState } from 'react'
import { Flame, ThermometerSun } from 'lucide-react'

import { salesData } from '../../data/salesData'

type FunnelType = 'warm' | 'hot'

type Stage = {
  label: string
  value: number
}

function ConversionCard({
  title,
  icon: Icon,
  color,
  stages,
}: {
  title: string
  icon: typeof Flame
  color: string
  stages: Stage[]
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center gap-3">
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={22} />
        </div>

        <h3 className="text-lg font-semibold text-slate-800">
          {title}
        </h3>
      </div>

      <div className="space-y-5">
        {stages.map((stage) => (
          <div key={stage.label}>
            <div className="mb-2 flex justify-between gap-4 text-sm">
              <span className="text-slate-600">{stage.label}</span>
              <span className="font-semibold text-slate-800">
                {stage.value}%
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-500 transition-all duration-300"
                style={{ width: `${stage.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
export default function ConversionAnalysis({
    embedded = false,
    }: {
    embedded?: boolean
    }) {
  const [funnelType, setFunnelType] = useState<FunnelType>('warm')

  const isWarm = funnelType === 'warm'

  const stages: Stage[] = isWarm
    ? [
        {
          label: 'Переход в диалог',
          value: salesData.funnel.warm.dialogue,
        },
        {
          label: 'Заказ или получение денег',
          value: salesData.funnel.warm.orderOrPayment,
        },
        {
          label: 'Полная оплата за 14 дней',
          value: salesData.funnel.warm.fullPayment,
        },
      ]
    : [
        {
          label: 'Переход в диалог',
          value: salesData.funnel.hot.dialogue,
        },
        {
          label: 'Полная оплата за 14 дней',
          value: salesData.funnel.hot.fullPayment,
        },
      ]

  return (
    <section className={embedded ? '' : 'mt-8'}>
      {embedded ? (
        <div className="mb-5 text-sm font-bold text-slate-700">
          Конверсия по типам обращений
        </div>
      ) : (
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-slate-900">
            Конверсия обращений
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Посмотрите этапы отдельно для каждого типа обращений.
          </p>
        </div>
      )}

      <div
        className="mb-5 flex w-fit max-w-full rounded-xl bg-slate-100 p-1"
        role="tablist"
        aria-label="Тип обращений"
      >
        <button
          type="button"
          role="tab"
          aria-selected={isWarm}
          onClick={() => setFunnelType('warm')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
            isWarm
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          Тёплые обращения
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={!isWarm}
          onClick={() => setFunnelType('hot')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
            !isWarm
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          Горячие обращения
        </button>
      </div>

      <div role="tabpanel">
        <ConversionCard
          title={isWarm ? 'Тёплые обращения' : 'Горячие обращения'}
          icon={isWarm ? ThermometerSun : Flame}
          color={
            isWarm
              ? 'bg-orange-50 text-orange-600'
              : 'bg-red-50 text-red-600'
          }
          stages={stages}
        />
      </div>
    </section>
  )
}