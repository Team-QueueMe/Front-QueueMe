import type { ComponentType, SVGProps } from 'react';
import type { Category as ApiCategory } from '../../../types';
import { IcCalendar, IcList, IcProposal, IcStudy } from '../../../asset/icon';

export const CategoryIconMap: Record<
  ApiCategory,
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  meeting: IcCalendar,
  study: IcStudy,
  event: IcProposal,
  etc: IcList,
};
