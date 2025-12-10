import { Users, DollarSign, Activity, CreditCard } from 'lucide-react';

export default function DashboardPage() {
  const stats = [
    {
      title: '总收入',
      value: '¥45,231.89',
      change: '+20.1%',
      icon: DollarSign
    },
    { title: '活跃用户', value: '+2350', change: '+180.1%', icon: Users },
    { title: '销售额', value: '+12,234', change: '+19%', icon: CreditCard },
    { title: '活跃度', value: '+573', change: '+201', icon: Activity }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground">欢迎回来，这里是您的概览面板。</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="rounded-xl border bg-card text-card-foreground shadow-sm"
          >
            <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
              <h3 className="tracking-tight text-sm font-medium">
                {stat.title}
              </h3>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="p-6 pt-0">
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                较上月{' '}
                <span className="text-emerald-500 font-medium">
                  {stat.change}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 rounded-xl border bg-card text-card-foreground shadow-sm">
          <div className="p-6 flex flex-col space-y-1.5">
            <h3 className="font-semibold leading-none tracking-tight">
              最近概览
            </h3>
            <p className="text-sm text-muted-foreground">
              过去 30 天的数据走势
            </p>
          </div>
          <div className="p-6 pt-0 h-[300px] flex items-center justify-center bg-muted/10">
            <span className="text-muted-foreground">图表区域占位符</span>
          </div>
        </div>

        <div className="col-span-3 rounded-xl border bg-card text-card-foreground shadow-sm">
          <div className="p-6 flex flex-col space-y-1.5">
            <h3 className="font-semibold leading-none tracking-tight">
              最近销售
            </h3>
            <p className="text-sm text-muted-foreground">今日共有 265 笔交易</p>
          </div>
          <div className="p-6 pt-0">
            <div className="space-y-8">
              {[1, 2, 3, 4, 5].map((_, i) => (
                <div key={i} className="flex items-center">
                  <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                    OM
                  </div>
                  <div className="ml-4 space-y-1">
                    <p className="text-sm font-medium leading-none">
                      Olivia Martin
                    </p>
                    <p className="text-xs text-muted-foreground">
                      olivia.martin@email.com
                    </p>
                  </div>
                  <div className="ml-auto font-medium">+$1,999.00</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
