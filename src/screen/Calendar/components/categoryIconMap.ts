import type { ComponentType, SVGProps } from 'react';
import type { Category as ApiCategory } from '../../../types';
import { IcCalendar, IcList, IcProposal, IcUser } from '../../../asset/icon';

export const CategoryIconMap: Record<
  ApiCategory,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  meeting: IcUser,
  study: IcList,
  event: IcProposal,
  etc: IcCalendar,
};
