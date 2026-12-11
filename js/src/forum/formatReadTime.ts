import app from 'flarum/forum/app';

const MINUTES_PER_HOUR = 60;
const MINUTES_PER_DAY = 1440;

export default function formatReadTime(totalMinutes: number, scope: 'discussion_list' | 'hero') {
  const key = (name: string) => `andrexdd-read-time.forum.${scope}.${name}`;

  if (totalMinutes < MINUTES_PER_HOUR) {
    return app.translator.trans(key('read_time_label'), { count: totalMinutes });
  }

  if (totalMinutes < MINUTES_PER_DAY) {
    const hours = Math.floor(totalMinutes / MINUTES_PER_HOUR);
    const minutes = totalMinutes % MINUTES_PER_HOUR;

    return minutes === 0
      ? app.translator.trans(key('read_time_hours_label'), { hours })
      : app.translator.trans(key('read_time_hours_minutes_label'), { hours, minutes });
  }

  const days = Math.floor(totalMinutes / MINUTES_PER_DAY);
  const hours = Math.floor((totalMinutes % MINUTES_PER_DAY) / MINUTES_PER_HOUR);

  return hours === 0
    ? app.translator.trans(key('read_time_days_label'), { days })
    : app.translator.trans(key('read_time_days_hours_label'), { days, hours });
}
