import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Command } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center px-4 md:px-6">
        <div className="mr-4 flex">
          <Link to="/" className="mr-6 flex items-center space-x-2">
            <Command className="h-6 w-6" />
            <span className="hidden font-bold sm:inline-block">ASP</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              to="/features"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              功能特性
            </Link>
            <Link
              to="/pricing"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              定价方案
            </Link>
            <Link
              to="/docs"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              文档中心
            </Link>
            <Link
              to="/blog"
              className="transition-colors hover:text-foreground/80 text-foreground/60"
            >
              博客
            </Link>
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <nav className="flex items-center space-x-2">
            <Link to="/login">
              <Button variant="ghost" size="sm">
                登录
              </Button>
            </Link>
            <Link to="/login">
              <Button size="sm">免费试用</Button>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
