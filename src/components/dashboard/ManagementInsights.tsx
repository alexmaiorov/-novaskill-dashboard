import {
  AlertTriangle,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Users,
  Clock,
  Activity,
  Lightbulb,
  ShieldCheck,
} from 'lucide-react'

import { salesData } from '../../data/salesData'

function ManagementInsights() {
  // Основные данные
  const { response, workload, team, peak, periods } = salesData

  // Динамика обращений
const growth = Math.round(
  ((periods.august.warm - periods.june.warm) /
    periods.june.warm) *
    100,
)

  // Расчёт нагрузки
  const weeklyWorkload =
    workload.dailyHours * workload.departmentDays

  const weeklyCapacity =
    workload.managerHours *
    workload.employeeDays *
    (1 - workload.reserve)

  const requiredStaff = Math.ceil(
    weeklyWorkload / weeklyCapacity
  )

  const capacityUtilization = Math.round(
    (weeklyWorkload /
      (team.contractorStaff * weeklyCapacity)) *
      100
  )

  // Вечернее окно: 64% суточной трудоёмкости
    const eveningHours =
    (workload.dailyHours *
        salesData.incomingDistribution.eveningShare) /
    100

    const eveningManagers = Math.ceil(
    eveningHours / workload.managerHours,
    )

    // Отношение максимального пика к среднему
    const peakRatio =
    Math.round((peak.maximum / peak.average) * 100) / 100

  // Оценка скорости реакции
  const responseProblem = response.within15min < 15

  // Оценка загрузки
  const workloadProblem = capacityUtilization >= 90

  // Итоговый статус
  const critical =
    capacityUtilization > 110 ||
    response.median.includes('сут')

  const elevated =
    workloadProblem ||
    responseProblem ||
    growth > 50

  const status = critical
    ? 'Критическая ситуация'
    : elevated
      ? 'Повышенная нагрузка'
      : 'Стабильная работа'

  const statusColor = critical
    ? 'text-red-600'
    : elevated
      ? 'text-amber-600'
      : 'text-emerald-600'

  const statusBg = critical
    ? 'bg-red-50 border-red-200'
    : elevated
      ? 'bg-amber-50 border-amber-200'
      : 'bg-emerald-50 border-emerald-200'

  const recommendations = []

  if (responseProblem) {
    recommendations.push({
      title: 'Ускорить обработку обращений',
      description:
        'Только 6% обращений получают первое касание менеджера в первые 15 минут. Необходимо пересмотреть распределение входящих заявок и настроить автоматические уведомления.',
    })
  }

  if (workloadProblem) {
    recommendations.push({
      title: 'Оптимизировать кадровую нагрузку',
      description:
        `Текущая загрузка составляет ${capacityUtilization}% расчётной мощности. Рекомендуется предусмотреть кадровый резерв и пересмотреть распределение задач.`,
    })
  }

  if (growth > 50) {
    recommendations.push({
      title: 'Подготовиться к росту обращений',
      description:
        `Количество обращений выросло на ${growth}% относительно июня. Необходимо заранее адаптировать ресурсы к увеличению нагрузки.`,
    })
  }

  if (recommendations.length === 0) {
    recommendations.push({
      title: 'Поддерживать текущую эффективность',
      description:
        'Критических отклонений не обнаружено. Рекомендуется продолжать мониторинг основных показателей.',
    })
  }

  return (
    <section id="management-insights" className="space-y-6 scroll-mt-8">

      {/* Заголовок */}
      <div>
        <div className="flex items-center gap-2">
          <Activity className="h-6 w-6 text-indigo-600" />

          <h2 className="text-2xl font-bold text-slate-900">
            Управленческие выводы
          </h2>
        </div>

        <p className="mt-1 text-sm text-slate-500">
          Автоматическая оценка состояния процессов и ресурсов
        </p>
      </div>

      {/* Итоговый статус */}
      <div className={`rounded-2xl border p-6 ${statusBg}`}>
        <div className="flex items-start gap-4">

          {critical ? (
            <AlertCircle className="h-8 w-8 text-red-600" />
          ) : elevated ? (
            <AlertTriangle className="h-8 w-8 text-amber-600" />
          ) : (
            <CheckCircle2 className="h-8 w-8 text-emerald-600" />
          )}

          <div>
            <p className="text-sm font-medium text-slate-600">
              Итоговый статус организации
            </p>

            <h3 className={`mt-1 text-2xl font-bold ${statusColor}`}>
              {status}
            </h3>

            <p className="mt-2 text-sm text-slate-600">
              {critical
                ? 'Выявлены критические отклонения, требующие немедленного вмешательства.'
                : elevated
                  ? 'Общая работоспособность сохраняется, однако отдельные показатели требуют управленческого внимания.'
                  : 'Основные показатели находятся в допустимых пределах.'}
            </p>
          </div>
        </div>
      </div>

      {/* Ключевые показатели */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <MetricCard
          icon={<TrendingUp />}
          title="Рост обращений"
          value={`+${growth}%`}
          description="С июня по август"
        />

        <MetricCard
          icon={<Clock />}
          title="Медиана первого касания"
          value={response.median}
          description="Время до ответа менеджера"
        />

        <MetricCard
          icon={<Users />}
          title="Численность команды"
          value={`${team.contractorStaff}`}
          description={`В средней смене: ${team.managersInShift}`}
        />

        <MetricCard
          icon={<Activity />}
          title="Плановая мощность штата"
          value={`${capacityUtilization}%`}
          description="Расчёт при графике 5/2 и резерве"
        />

      </div>

      {/* Состояние процессов */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">

        <h3 className="mb-5 text-lg font-semibold text-slate-900">
          Оценка состояния процессов
        </h3>

        <div className="space-y-5">

          <ProgressItem
            title="Первое касание за 15 минут"
            value={response.within15min}
            suffix="%"
            warning={responseProblem}
          />

          <ProgressItem
            title="Автоматизация первичной обработки"
            value={response.automationFirst}
            suffix="%"
          />

          <ProgressItem
            title="Потребность в штате с учётом резерва"
            value={capacityUtilization}
            suffix="%"
            warning={workloadProblem}
          />

        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">

          <div>
            <p className="text-sm text-slate-500">
              Расчётная потребность
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-900">
              {requiredStaff} сотрудников
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Максимальная пиковая нагрузка
            </p>

            <p className="mt-1 text-2xl font-bold text-slate-900">
              {peak.maximum}
            </p>
          </div>

        </div>
      </div>

      {/* Проблемные зоны */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6">

        <div className="mb-5 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-amber-500" />

          <h3 className="text-lg font-semibold text-slate-900">
            Зоны управленческого внимания
          </h3>
        </div>

        <div className="space-y-3">

          {responseProblem && (
            <ProblemItem
              title="Низкая скорость реакции"
              description="Только 6% обращений получают первое касание менеджера в течение 15 минут."
            />
          )}

          {workloadProblem && (
            <ProblemItem
              title="Высокая загрузка сотрудников"
              description={`Расчётная загрузка ресурсов составляет ${capacityUtilization}%.`}
            />
          )}

          {growth > 50 && (
            <ProblemItem
              title="Увеличение потока обращений"
              description={`Количество обращений увеличилось на ${growth}% за рассматриваемый период.`}
            />
          )}

        </div>
      </div>

      {/* Рекомендации */}
      <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6">

        <div className="mb-5 flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-indigo-600" />

          <h3 className="text-lg font-semibold text-slate-900">
            Управленческие рекомендации
          </h3>
        </div>

        <div className="space-y-4">

          {recommendations.map((item, index) => (
            <div
              key={index}
              className="rounded-xl border border-white bg-white p-4"
            >
              <div className="flex items-start gap-3">

                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />

                <div>
                  <h4 className="font-semibold text-slate-900">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
        {/* План перехода */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-5 flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-blue-600" />

            <h3 className="text-lg font-semibold text-slate-900">
            План поэтапного перехода
            </h3>
        </div>

        <div className="space-y-4">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Этап 1 · Месяц 1
                </span>

                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500">
                Пилот
                </span>
            </div>

            <h4 className="mt-2 font-semibold text-slate-900">
                Внутренняя команда на вечернее окно
            </h4>

            <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Нанять {eveningManagers} менеджеров в смену, чтобы закрыть период{' '}
                {salesData.incomingDistribution.eveningStart}–
                {salesData.incomingDistribution.eveningEnd}. На него приходится{' '}
                {salesData.incomingDistribution.eveningShare}% обращений —
                около {eveningHours.toFixed(1)} ч ежедневной нагрузки.
                Дневной поток на этом этапе продолжает обрабатывать подрядчик.
            </p>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Этап 2 · Месяцы 2–3
                </span>

                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500">
                Масштабирование
                </span>
            </div>

            <h4 className="mt-2 font-semibold text-slate-900">
                Перевод основного потока внутрь
            </h4>

            <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Довести внутреннюю команду до {requiredStaff - 2}–{requiredStaff}{' '}
                сотрудников и перевести тёплые контакты на собственную обработку.
                Цель этапа — первое касание менеджера за 15 минут вместо текущих{' '}
                {response.within15min}% обращений.
            </p>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Этап 3 · Выход на штат
                </span>

                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500">
                Штат {requiredStaff} чел.
                </span>
            </div>

            <h4 className="mt-2 font-semibold text-slate-900">
                Собственный отдел на плановой мощности
            </h4>

            <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Штат {requiredStaff} сотрудников при графике {workload.employeeDays}/2
                и резерве мощности {workload.reserve * 100}%. Базовая потребность
                без резерва — {Math.ceil((workload.dailyHours * workload.departmentDays) / (workload.managerHours * workload.employeeDays))}{' '}
                человек. В средней смене должно работать не меньше{' '}
                {Math.ceil(workload.dailyHours / workload.managerHours)} менеджеров.
            </p>
            </div>
        </div>
        </div>

        {/* Роль аутсорсинга */}
        <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-6">
        <div className="mb-5 flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-600" />

            <h3 className="text-lg font-semibold text-slate-900">
            Роль аутсорсинга после перехода
            </h3>
        </div>

        <p className="text-sm leading-relaxed text-slate-600">
            Отказываться от подрядчика полностью не стоит: максимальный пик
            достигает {peak.maximum} обращений в день — примерно в {peakRatio} раза
            выше среднего пика. Аутсорсинг целесообразно сохранить как резерв
            на пиковые дни и первые {peak.duration} дня живых запусков, пока
            внутренняя команда не вышла на плановую мощность.
        </p>
        </div>
    </section>
  )
}

// Карточка показателя
function MetricCard({
  icon,
  title,
  value,
  description,
}: {
  icon: React.ReactNode
  title: string
  value: string
  description: string
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">

      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        {icon}
      </div>

      <p className="text-sm text-slate-500">
        {title}
      </p>

      <p className="mt-1 text-2xl font-bold text-slate-900">
        {value}
      </p>

      <p className="mt-1 text-xs text-slate-400">
        {description}
      </p>

    </div>
  )
}

// Индикатор процесса
function ProgressItem({
  title,
  value,
  suffix,
  warning = false,
}: {
  title: string
  value: number
  suffix: string
  warning?: boolean
}) {
  return (
    <div>

      <div className="mb-2 flex justify-between gap-4">

        <span className="text-sm text-slate-600">
          {title}
        </span>

        <span className={`text-sm font-semibold ${warning ? 'text-amber-600' : 'text-slate-900'}`}>
          {value}{suffix}
        </span>

      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-100">

        <div
          className={`h-full rounded-full transition-all ${
            warning ? 'bg-amber-500' : 'bg-indigo-500'
          }`}
          style={{ width: `${Math.min(value, 100)}%` }}
        />

      </div>

    </div>
  )
}

// Проблемная зона
function ProblemItem({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl bg-amber-50 p-4">

      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />

      <div>
        <p className="font-medium text-slate-900">
          {title}
        </p>

        <p className="mt-1 text-sm text-slate-600">
          {description}
        </p>
      </div>

    </div>
  )
}

export default ManagementInsights