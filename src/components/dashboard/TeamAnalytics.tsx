import {
  Users,
  Phone,
  MessageSquare,
  Headphones,
  Activity,
  TrendingUp,
} from 'lucide-react'

import { salesData } from '../../data/salesData'

export default function TeamAnalytics({
  embedded = false,
}: {
  embedded?: boolean
}) {
  const { team, workload } = salesData

  const activityPercentage = Math.round(
    (team.activityHours / workload.managerHours) * 100,
  )

  const metrics = [
    {
      title: 'Попыток звонка',
      value: team.calls,
      description: 'На одного менеджера в день',
      icon: Phone,
      iconColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Сообщений',
      value: team.messages,
      description: 'На одного менеджера в день',
      icon: MessageSquare,
      iconColor: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Телефонное время',
      value: team.phoneMinutes,
      description: 'Минут в день, включая гудки',
      icon: Headphones,
      iconColor: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      title: 'Зафиксированная активность',
      value: team.activityHours,
      description: 'Часов на менеджера в день',
      icon: Activity,
      iconColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
  ]

  return (
    <section>
     {!embedded && (  
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-blue-600">
          <Users size={17} />
          Команда и ресурсы
        </div>

        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
          Аналитика подрядчика
        </h2>

        <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
          Состав команды и ежедневная активность менеджеров.
        </p>
      </div>
     )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-blue-50 p-6">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <Users size={18} className="text-blue-600" />
            Менеджеров в штате подрядчика
          </div>

          <div className="mt-4 text-5xl font-extrabold text-slate-900">
            {team.contractorStaff}
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Всего сотрудников
          </p>
        </div>

        <div className="rounded-2xl bg-indigo-50 p-6">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
            <Users size={18} className="text-indigo-600" />
            Менеджеров в средней смене
          </div>

          <div className="mt-4 flex items-baseline gap-2">
            <span className="text-5xl font-extrabold text-slate-900">
              {team.managersInShift}
            </span>

            <span className="text-sm text-slate-500">
              человек
            </span>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Среднее количество одновременно работающих менеджеров
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon

          return (
            <div
              key={metric.title}
              className="rounded-2xl border border-slate-100 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${metric.bgColor}`}>
                  <Icon size={20} className={metric.iconColor} />
                </div>
              </div>

              <div className="mt-5 text-3xl font-extrabold text-slate-900">
                {metric.value}
              </div>

              <p className="mt-1 text-sm font-medium text-slate-700">
                {metric.title}
              </p>

              <p className="mt-1 text-xs text-slate-500">
                {metric.description}
              </p>
            </div>
          )
        })}
      </div>

      <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Полезное время менеджера
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Зафиксированная активность относительно расчётной нормы
            </p>
          </div>

          <div className="text-2xl font-extrabold text-emerald-600">
            {activityPercentage}%
          </div>
        </div>

        <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${Math.min(activityPercentage, 100)}%` }}
          />
        </div>

        <div className="mt-3 flex flex-col justify-between gap-1 text-sm text-slate-500 sm:flex-row">
          <span>
            Активность: {team.activityHours} ч на менеджера в день
          </span>
          <span>
            Расчётная норма: {workload.managerHours} ч
          </span>
        </div>

        <div className="mt-5 flex items-start gap-2 border-t border-slate-100 pt-4 text-sm text-slate-500">
          <TrendingUp size={17} className="mt-0.5 shrink-0 text-blue-600" />
          <p>
            В среднем в смене подрядчика работает {team.managersInShift} менеджера.
            Штат команды — {team.contractorStaff} человек.
          </p>
        </div>
      </div>
    </section>
  )
}