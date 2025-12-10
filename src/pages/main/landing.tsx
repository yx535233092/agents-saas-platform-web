import { Button } from '@/components/ui/button';
import { ArrowRight, Bot, Zap, Shield, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
        <div className="container mx-auto flex max-w-[64rem] flex-col items-center gap-4 text-center">
          <div className="rounded-2xl bg-muted px-4 py-1.5 text-sm font-medium">
            🚀 现已发布 v2.0 版本
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            构建您的专属 <span className="text-primary">AI 智能体</span> <br />
            驱动业务无限可能
          </h1>
          <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
            ASP (Agents SaaS Platform) 提供一站式智能体构建、部署与管理服务。
            无需编写代码，即可让 AI 为您的企业创造价值。
          </p>
          <div className="space-x-4">
            <Link to="/login">
              <Button size="lg" className="h-11 px-8">
                立即开始
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="h-11 px-8">
              查看演示
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto space-y-6 bg-slate-50 py-8 dark:bg-transparent md:py-12 lg:py-24">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl font-bold">
            核心功能特性
          </h2>
          <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
            我们提供企业级的功能套件，满足您从原型开发到大规模生产的所有需求。
          </p>
        </div>
        <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
          <div className="relative overflow-hidden rounded-lg border bg-background p-2">
            <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
              <Bot className="h-12 w-12 text-primary" />
              <div className="space-y-2">
                <h3 className="font-bold">智能体编排</h3>
                <p className="text-sm text-muted-foreground">
                  可视化拖拽式工作流，轻松构建复杂的 AI 业务逻辑。
                </p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg border bg-background p-2">
            <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
              <Zap className="h-12 w-12 text-primary" />
              <div className="space-y-2">
                <h3 className="font-bold">极速部署</h3>
                <p className="text-sm text-muted-foreground">
                  一键发布到 Web、微信、钉钉等多个渠道，即刻上线。
                </p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg border bg-background p-2">
            <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
              <Shield className="h-12 w-12 text-primary" />
              <div className="space-y-2">
                <h3 className="font-bold">企业级安全</h3>
                <p className="text-sm text-muted-foreground">
                  私有化部署选项，完善的权限管理与数据加密机制。
                </p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg border bg-background p-2">
            <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
              <Cpu className="h-12 w-12 text-primary" />
              <div className="space-y-2">
                <h3 className="font-bold">多模型支持</h3>
                <p className="text-sm text-muted-foreground">
                  无缝切换 GPT-4, Claude, Llama 等主流大模型，降低成本。
                </p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg border bg-background p-2">
            <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
              <div className="space-y-2">
                <h3 className="font-bold">知识库集成</h3>
                <p className="text-sm text-muted-foreground">
                  上传文档即可构建专属知识库，RAG 技术加持，回答更精准。
                </p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg border bg-background p-2">
            <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
              <div className="space-y-2">
                <h3 className="font-bold">API 开放</h3>
                <p className="text-sm text-muted-foreground">
                  提供标准 RESTful API，方便集成到您现有的业务系统中。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto py-8 md:py-12 lg:py-24">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
          <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl font-bold">
            准备好开始了吗？
          </h2>
          <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
            立即加入数千家企业的行列，开始构建您的智能体应用。
          </p>
          <Link to="/login">
            <Button size="lg" className="mt-4">
              免费注册账号
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}

