import type { ComponentType, SVGProps } from 'react';
import type { Category as ApiCategory } from '../../../types';
import { IcCalendar, IcProposal, IcUser } from '../../../asset/icon';

export const CategoryIconMap: Record<
  ApiCategory,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  work: IcProposal,
  study: IcUser,
  event: IcProposal,
  etc: IcCalendar,
};
