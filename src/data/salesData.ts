export const salesData = {
  periods: {
    june: {
      label: 'Июнь',
      warm: 92,
      hot: 9,
    },
    july: {
      label: 'Июль',
      warm: 127,
      hot: 14,
    },
    august: {
      label: 'Август',
      warm: 176,
      hot: 18,
    },
  },

  funnel: {
    warm: {
      dialogue: 64,
      orderOrPayment: 18,
      fullPayment: 7,
    },
    hot: {
      dialogue: 82,
      fullPayment: 43,
    },
  },

  incomingDistribution: {
    eveningShare: 64,
    eveningStart: '18:30',
    eveningEnd: '22:30',
  },

  peak: {
    average: 420,
    maximum: 690,
    hotMaximum: 86,
    duration: 2,
  },

  team: {
    contractorStaff: 12,
    managersInShift: 9.2,
    calls: 96,
    messages: 118,
    phoneMinutes: 128,
    activityHours: 6.2,
  },

  response: {
    median: '8 ч 40 мин',
    within15min: 6,
    within3hours: 34,
    automationFirst: 65,
  },

  workload: {
    dailyHours: 48,
    managerHours: 7,
    departmentDays: 7,
    employeeDays: 5,
    reserve: 0.2,
  },
} as const