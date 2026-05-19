const WITHDRAWAL_DAYS = [6, 21];
const MIN_BALANCE = 300;
const MIN_WITHDRAW_AMOUNT = 300;
const TIMEZONE = "Asia/Kolkata";

const getISTDate = () => {
  const formatter = new Intl.DateTimeFormat("en-IN", {
    timeZone: TIMEZONE,
    day: "numeric",
    month: "numeric",
    year: "numeric",
  });

  const parts = formatter.formatToParts(new Date());
  const get = (type) => parseInt(parts.find((p) => p.type === type).value, 10);

  return {
    day: get("day"),
    month: get("month"),
    year: get("year"),
  };
};

const isWithdrawalDay = (date = getISTDate()) => WITHDRAWAL_DAYS.includes(date.day);

const getNextWithdrawalDate = () => {
  const { day, month, year } = getISTDate();
  const today = new Date(year, month - 1, day);

  const candidates = [];

  for (const d of WITHDRAWAL_DAYS) {
    const thisMonth = new Date(year, month - 1, d);
    if (thisMonth >= today) candidates.push(thisMonth);
  }

  if (candidates.length === 0) {
    const nextMonth = month === 12 ? 1 : month + 1;
    const nextYear = month === 12 ? year + 1 : year;
    candidates.push(new Date(nextYear, nextMonth - 1, 6));
  }

  candidates.sort((a, b) => a - b);
  return candidates[0];
};

const formatDateIN = (date) =>
  date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TIMEZONE,
  });

const getWithdrawalEligibility = async (user, pendingWithdrawal = null) => {
  const balance = user?.balance ?? 0;
  const withdrawalDay = isWithdrawalDay();
  const nextDate = getNextWithdrawalDate();

  const checks = [
    {
      ok: user?.isActive,
      reason: "Account must be activated before withdrawal.",
    },
    {
      ok: user?.kycStatus === 'verified',
      reason: user?.kycStatus === 'pending'
        ? "Your KYC verification is currently pending review."
        : "KYC verification is required before you can request withdrawals.",
    },
    {
      ok: Boolean(user?.walletAddress?.trim()),
      reason: "Please add your wallet address in Profile first.",
    },
    {
      ok: withdrawalDay,
      reason: `Withdrawals are only allowed on the ${WITHDRAWAL_DAYS.join("th and ")}th of every month (today is not a withdrawal day).`,
    },
    {
      ok: balance >= MIN_BALANCE,
      reason: `Minimum balance of ₹${MIN_BALANCE} is required to withdraw.`,
    },
    {
      ok: !pendingWithdrawal,
      reason: "You already have a pending withdrawal request.",
    },
  ];

  const failed = checks.find((c) => !c.ok);

  return {
    canWithdraw: !failed,
    reason: failed?.reason || null,
    balance,
    minBalance: MIN_BALANCE,
    minWithdrawAmount: MIN_WITHDRAW_AMOUNT,
    isWithdrawalDay: withdrawalDay,
    allowedDays: WITHDRAWAL_DAYS,
    nextWithdrawalDate: formatDateIN(nextDate),
    hasWallet: Boolean(user?.walletAddress?.trim()),
    isActive: Boolean(user?.isActive),
    hasPendingWithdrawal: Boolean(pendingWithdrawal),
    kycStatus: user?.kycStatus || 'unverified',
    kycRejectReason: user?.kycRejectReason || '',
    todayIST: getISTDate(),
  };
};

module.exports = {
  WITHDRAWAL_DAYS,
  MIN_BALANCE,
  MIN_WITHDRAW_AMOUNT,
  getISTDate,
  isWithdrawalDay,
  getNextWithdrawalDate,
  getWithdrawalEligibility,
};
