import {
  type Dispatch,
  type SetStateAction,
  useState,
} from 'react'
import {
  Calculator,
  Users,
  Clock,
  CalendarDays,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react'
import { salesData } from '../../data/salesData'


function WorkloadCalculator({
  embedded = false,
}: {
  embedded?: boolean
}) {
    const [dailyHours, setDailyHours] = useState<number>(
    salesData.workload.dailyHours,
    )

    const [managerHours, setManagerHours] = useState<number>(
    salesData.workload.managerHours,
    )

    const [departmentDays, setDepartmentDays] = useState<number>(
    salesData.workload.departmentDays,
    )

    const [employeeDays, setEmployeeDays] = useState<number>(
    salesData.workload.employeeDays,
    )
    const [reserve, setReserve] = useState<number>(
    salesData.workload.reserve * 100,
    )
    const [managersInShift, setManagersInShift] = useState<number>(7)
  const actualStaff = salesData.team.contractorStaff

  const weeklyWorkload = dailyHours * departmentDays
  const weeklyCapacity = managerHours * employeeDays * (1 - reserve / 100)

  const requiredStaff =
    weeklyCapacity > 0
      ? Math.ceil(weeklyWorkload / weeklyCapacity)
      : 0
    const baseWeeklyCapacity = managerHours * employeeDays

    const baseStaff =
    baseWeeklyCapacity > 0
        ? Math.ceil(weeklyWorkload / baseWeeklyCapacity)
        : 0
  const difference = actualStaff - requiredStaff

  const shiftCapacity = managersInShift * managerHours
const loadPerManager =
  managersInShift > 0 ? dailyHours / managersInShift : 0

const shiftCoverage =
  dailyHours > 0
    ? Math.round((shiftCapacity / dailyHours) * 100)
    : 0

const shiftStatus =
  shiftCapacity < dailyHours
    ? 'Дефицит'
    : shiftCapacity <= dailyHours + managerHours
      ? 'Баланс'
      : 'Резерв'

const shiftStatusColor =
  shiftStatus === 'Дефицит'
    ? 'text-red-600'
    : shiftStatus === 'Баланс'
      ? 'text-amber-600'
      : 'text-emerald-600'

const shiftStatusBg =
  shiftStatus === 'Дефицит'
    ? 'bg-red-50'
    : shiftStatus === 'Баланс'
      ? 'bg-amber-50'
      : 'bg-emerald-50'

const status =
  difference > 0
    ? 'Штат выше расчётной потребности'
    : difference < 0
      ? 'Штат ниже расчётной потребности'
      : 'Штат равен расчётной потребности'

  const statusColor =
    difference >= 0
      ? 'text-emerald-600'
      : 'text-red-600'

  const statusBg =
    difference >= 0
      ? 'bg-emerald-50'
      : 'bg-red-50'

  const inputClass =
    'w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-lg font-semibold text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

    type CalculatorParameter = {
        label: string
        description: string
        value: number
        setter: Dispatch<SetStateAction<number>>
        icon: typeof Clock
        suffix: string
        min: number
        max?: number
    }
    const parameters: CalculatorParameter[] = [
    {
      label: 'Ежедневная трудоёмкость',
      description: 'Общее количество рабочих часов в день',
      value: dailyHours,
      setter: setDailyHours,
      icon: Clock,
      suffix: 'ч',
      min: 1,
    },
    {
      label: 'Эффективные часы сотрудника',
      description: 'Полезное рабочее время одного сотрудника в день',
      value: managerHours,
      setter: setManagerHours,
      icon: Users,
      suffix: 'ч',
      min: 1,
    },
    {
      label: 'Рабочие дни отдела',
      description: 'Количество дней работы отдела в неделю',
      value: departmentDays,
      setter: setDepartmentDays,
      icon: CalendarDays,
      suffix: 'дн.',
      min: 1,
      max: 7,
    },
    {
      label: 'Рабочие дни сотрудника',
      description: 'Количество рабочих дней одного сотрудника в неделю',
      value: employeeDays,
      setter: setEmployeeDays,
      icon: CalendarDays,
      suffix: 'дн.',
      min: 1,
      max: 7,
    },
  ]

  return (
    <section className="space-y-6">
      {embedded && (
      <div>
        <div className="mb-2 flex items-center gap-2 text-blue-600">
          <Calculator size={20} />
          <span className="text-sm font-semibold uppercase tracking-wider">
            Планирование ресурсов
          </span>
        </div>

        <h2 className="text-2xl font-bold text-slate-900">
          Калькулятор штатной нагрузки
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Расчёт необходимой численности сотрудников с учётом графика работы и резерва мощности.
        </p>
      </div>
     )}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Параметры расчёта */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-6 text-lg font-semibold text-slate-900">
            Исходные параметры
          </h3>

          <div className="space-y-5">
            {parameters.map((parameter) => {
              const Icon = parameter.icon

              return (
                <div key={parameter.label}>
                  <div className="mb-2 flex items-center gap-2">
                    <Icon size={17} className="text-slate-400" />
                    <label className="text-sm font-medium text-slate-700">
                      {parameter.label}
                    </label>
                  </div>

                  <p className="mb-2 text-xs text-slate-400">
                    {parameter.description}
                  </p>

                  <div className="relative">
                    <input
                      type="number"
                      min={parameter.min}
                      max={parameter.max}
                      step="0.1"
                      value={parameter.value}
                      onChange={(event) =>
                        parameter.setter(
                          Math.max(
                            parameter.min,
                            Math.min(
                              parameter.max ?? Infinity,
                              Number(event.target.value)
                            )
                          )
                        )
                      }
                      className={inputClass}
                    />

                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                      {parameter.suffix}
                    </span>
                  </div>
                </div>
              )
            })}

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="text-sm font-medium text-slate-700">
                  Резерв мощности
                </label>

                <span className="text-sm font-semibold text-blue-600">
                  {reserve}%
                </span>
              </div>

              <p className="mb-3 text-xs text-slate-400">
                Доля рабочего времени, оставляемая в резерве.
              </p>

              <input
                type="range"
                min="0"
                max="50"
                step="5"
                value={reserve}
                onChange={(event) => setReserve(Number(event.target.value))}
                className="w-full accent-blue-600"
              />

              <div className="mt-1 flex justify-between text-xs text-slate-400">
                <span>0%</span>
                <span>25%</span>
                <span>50%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Результаты */}
        <div className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
  <div className="flex items-start justify-between gap-4">
    <div>
      <h3 className="text-lg font-semibold text-slate-900">
        Менеджеров в смене
      </h3>

      <p className="mt-1 text-sm text-slate-500">
        Сценарий покрытия ежедневной нагрузки
      </p>
    </div>

    <span className="rounded-xl bg-blue-50 px-3 py-2 text-lg font-bold text-blue-700">
      {managersInShift}
    </span>
  </div>

  <input
    type="range"
    min="3"
    max="12"
    step="1"
    value={managersInShift}
    onChange={(event) =>
      setManagersInShift(Number(event.target.value))
    }
    className="mt-6 w-full accent-blue-600"
    aria-label="Количество менеджеров в смене"
  />

  <div className="mt-1 flex justify-between text-xs text-slate-400">
    <span>3</span>
    <span>12 менеджеров</span>
  </div>

  <div className="mt-6 grid gap-3 sm:grid-cols-2">
    <div className="rounded-xl bg-slate-50 p-4">
      <p className="text-xs text-slate-500">
        Мощность смены
      </p>
      <p className="mt-1 text-xl font-bold text-slate-900">
        {shiftCapacity.toFixed(1)} ч
      </p>
    </div>

    <div className="rounded-xl bg-slate-50 p-4">
      <p className="text-xs text-slate-500">
        Нагрузка на менеджера
      </p>
      <p className="mt-1 text-xl font-bold text-slate-900">
        {loadPerManager.toFixed(1)} ч
      </p>
    </div>
  </div>

  <div className={`mt-4 rounded-xl p-4 ${shiftStatusBg}`}>
    <div className={`font-semibold ${shiftStatusColor}`}>
      Статус: {shiftStatus}
    </div>

    <p className={`mt-1 text-sm ${shiftStatusColor}`}>
      Покрытие ежедневной нагрузки: {shiftCoverage}%
    </p>
  </div>
</div>
          <div className="rounded-2xl bg-slate-900 p-6 text-white shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-300">
                Рекомендуемый штат с резервом
              </span>

              <Users size={22} className="text-blue-400" />
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <p className="mt-3 text-sm text-slate-400">
                {requiredStaff} сотрудников с учётом резерва мощности {reserve}%.
                Базовая потребность без резерва — {baseStaff}.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-5 text-lg font-semibold text-slate-900">
              Сравнение численности штата
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">
                  Фактический штат
                </p>
                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {actualStaff}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  сотрудников
                </p>
              </div>

              <div className="rounded-xl bg-blue-50 p-4">
                <p className="text-xs text-blue-600">
                  Требуется
                </p>
                <p className="mt-2 text-3xl font-bold text-blue-700">
                  {requiredStaff}
                </p>
                <p className="mt-1 text-xs text-blue-500">
                  сотрудников
                </p>
              </div>
            </div>

            <div className={`mt-5 rounded-xl p-4 ${statusBg}`}>
              <div className="flex items-center gap-2">
                {difference >= 0 ? (
                  <CheckCircle2 size={20} className={statusColor} />
                ) : (
                  <AlertCircle size={20} className={statusColor} />
                )}

                <span className={`font-semibold ${statusColor}`}>
                  {status}
                </span>
              </div>

              <p className={`mt-2 text-sm ${statusColor}`}>
                {difference > 0
                    ? `В штате подрядчика на ${difference} ${difference === 1 ? 'сотрудника больше' : 'сотрудников больше'}, чем в расчётной потребности.`
                    : difference < 0
                    ? `Для достижения расчётной численности не хватает ${Math.abs(difference)} ${Math.abs(difference) === 1 ? 'сотрудника' : 'сотрудников'}.`
                    : 'Численность штата совпадает с расчётной потребностью. Фактическое покрытие смен оценивается отдельно.'}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <TrendingUp size={19} className="text-blue-600" />
              <h3 className="font-semibold text-slate-900">
                Детали расчёта
              </h3>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">
                  Недельная трудоёмкость
                </span>
                <span className="font-semibold text-slate-800">
                  {weeklyWorkload.toFixed(1)} ч
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-slate-500">
                   Эффективная недельная мощность одного сотрудника с резервом
                </span>
                <span className="font-semibold text-slate-800">
                  {weeklyCapacity.toFixed(1)} ч
                </span>
              </div>

              <div className="border-t border-slate-100 pt-3">
                <p className="text-xs leading-relaxed text-slate-400">
                  Формула: недельная трудоёмкость ÷ эффективная недельная
                  мощность одного сотрудника. Результат округляется вверх
                  до целого сотрудника.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WorkloadCalculator