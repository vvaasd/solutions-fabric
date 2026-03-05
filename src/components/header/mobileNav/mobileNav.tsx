import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
} from '@/components/ui';
import { Icon } from '@/components';
import { NAV_LINKS } from '@/const';

export const MobileNav = () => {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className="rounded-lg" aria-label="Меню навигации">
        <Icon name="burger" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        onCloseAutoFocus={(e) => e.preventDefault()}
        className="bg-background min-w-[min(376px,calc(100dvw-48px))] rounded-2xl border-none"
        align="end">
        <DropdownMenuGroup>
          {NAV_LINKS.map(({ href, label }) => (
            <DropdownMenuItem
              asChild
              key={label}
              className="bg-none p-4 text-base">
              <a href={href}>{label}</a>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
