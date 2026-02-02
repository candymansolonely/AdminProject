import { AppLayout } from '@/layout/components/app.layout';
import { Routes } from '@angular/router';
import { PERMISSIONS_PACS } from 'common-lib/src/lib/constants/permissions';
import { AuthGuard } from 'common-lib/src/public-api';

export const routes: Routes = [
  {
    path: '',
    component: AppLayout,
    canActivate: [AuthGuard],
    children: [
      // {
      //   path: 'casestudy',
      //   data: { breadcrumb: 'Danh sách ca chụp', requiredPermission: PERMISSIONS_PACS.PACS_CASESTUDY_VIEW },
      //   canActivate: [AuthGuard],
      //   loadComponent: () => import('./app/components/case-study/case-study.component').then(m => m.CaseStudyComponent)
      // },
    ]
  },
  {
    path: 'oauth2-callback',
    loadComponent: () => import('common-lib/src/lib/components/oauth2-callback.component').then(m => m.Oauth2CallbackComponent)
  }
]
