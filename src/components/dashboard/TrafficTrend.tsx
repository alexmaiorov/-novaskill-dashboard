import { useState } from 'react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from 'recharts'
import { TrendingUp, Users, Flame, Clock } from 'lucide-react'
import { salesData } from '../../data/salesData'

const chartData = [
  {
    month: 'Июнь',
    warm: salesData.periods.june.warm,
    hot: salesData.periods.june.hot,
  },
  {
    month: 'Июль',
    warm: salesData.periods.july.warm,
    hot: salesData.periods.july.hot,
  },
  {
    month: 'Август',
    warm: salesData.periods.august.warm,
    hot: salesData.periods.august.hot,
  },
]

const periods = [
  { id: 'june', label: 'Июнь' },
  { id: 'july', label: 'Июль' },
  { id: 'august', label: 'Август' },
] as const

type PeriodId = (typeof periods)[number]['id']

export default function TrafficTrend({
    embedded = false,
    }: {
    embedded?: boolean
    }) {
  const [selectedPeriod, setSelectedPeriod] =
    useState<PeriodId>('august')

  const selectedData = salesData.periods[selectedPeriod]

  const selectedLabel = periods.find(
    (period) => period.id === selectedPeriod,
  )?.label

  const activeMonth = selectedLabel

  return (
    <section>
            <div
        className={
          embedded
            ? 'flex flex-col justify-between gap-4 sm:flex-row sm:items-center'
            : 'flex flex-col justify-between gap-5 md:flex-row md:items-start'
        }
      >
        {embedded ? (
          <div className="text-sm font-bold text-slate-700">
            Динамика обращений по месяцам
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-blue-600">
              <TrendingUp size={17} />
              Входящий поток
            </div>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
              Динамика обращений
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
              Количество новых тёплых контактов и горячих заявок
              в среднем за день.
            </p>
          </div>
        )}

        <div className="flex w-fit rounded-xl bg-slate-100 p-1">
          {periods.map((period) => (
            <button
              key={period.id}
              onClick={() => setSelectedPeriod(period.id)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                selectedPeriod === period.id
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-blue-50 p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <Users size={17} className="text-blue-600" />
            Тёплые контакты
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-slate-900">
              {selectedData.warm}
            </span>
            <span className="text-sm text-slate-500">в день</span>
          </div>
        </div>

        <div className="rounded-2xl bg-orange-50 p-5">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <Flame size={17} className="text-orange-500" />
            Горячие заявки
          </div>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-slate-900">
              {selectedData.hot}
            </span>
            <span className="text-sm text-slate-500">в день</span>
          </div>
        </div>
      </div>
        <div className="mt-4 flex items-start gap-4 rounded-2xl border border-indigo-100 bg-indigo-50 p-5">
        <div className="shrink-0 rounded-xl bg-white p-3 text-indigo-600">
            <Clock size={20} />
        </div>

        <div>
            <div className="font-semibold text-slate-900">
            Вечерняя концентрация обращений
            </div>

            <p className="mt-1 text-sm leading-6 text-slate-600">
            {salesData.incomingDistribution.eveningShare}% обращений поступает
            с {salesData.incomingDistribution.eveningStart} до{' '}
            {salesData.incomingDistribution.eveningEnd}. При планировании
            графика важно обеспечить покрытие этого временного окна.
            </p>
        </div>
        </div>
      <div className="mt-8">
        <div className="mb-5 flex items-center justify-between">
          <div className="text-sm font-bold text-slate-700">
            Изменение потока за три месяца
          </div>

          <div className="text-xs text-slate-400">
            Выбран: {activeMonth}
          </div>
        </div>

        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#E8EDF5"
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94A3B8', fontSize: 12 }}
                dy={10}
              />

              <YAxis
                yAxisId="warm"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94A3B8', fontSize: 12 }}
              />

              <YAxis
                yAxisId="hot"
                orientation="right"
                hide
                domain={[0, 25]}
              />

              <Tooltip
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)',
                }}
                formatter={(value, name) => [
                  value,
                  name === 'warm'
                    ? 'Тёплые контакты'
                    : 'Горячие заявки',
                ]}
              />

              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                formatter={(value) =>
                  value === 'warm'
                    ? 'Тёплые контакты'
                    : 'Горячие заявки'
                }
              />

              <ReferenceLine
                x={activeMonth}
                yAxisId="warm"
                stroke="#CBD5E1"
                strokeDasharray="4 4"
              />

              <Line
                yAxisId="warm"
                type="monotone"
                dataKey="warm"
                stroke="#2563EB"
                strokeWidth={3}
                dot={{ r: 5, fill: '#2563EB', strokeWidth: 0 }}
                activeDot={{ r: 8 }}
              />

              <Line
                yAxisId="hot"
                type="monotone"
                dataKey="hot"
                stroke="#F97316"
                strokeWidth={3}
                dot={{ r: 5, fill: '#F97316', strokeWidth: 0 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
        С июня по август количество новых тёплых контактов выросло
        с 92 до 176 в день — на 91%.
      </div>
    </section>
  )
}