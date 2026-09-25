import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'acordeon',
    loadComponent: () => import('./paginas/acordeon/acordeon.page').then( m => m.AcordeonPage)
  },
  {
    path: 'badge',
    loadComponent: () => import('./paginas/badge/badge.page').then( m => m.BadgePage)
  },
  {
    path: 'card',
    loadComponent: () => import('./paginas/card/card.page').then( m => m.CardPage)
  },
  {
    path: 'botones',
    loadComponent: () => import('./paginas/botones/botones.page').then( m => m.BotonesPage)
  },
  {
    path: 'datetime',
    loadComponent: () => import('./paginas/datetime/datetime.page').then( m => m.DatetimePage)
  },
  {
    path: 'menu',
    loadComponent: () => import('./paginas/menu/menu.page').then( m => m.MenuPage)
  },
  {
    path: 'venta',
    loadComponent: () => import('./paginas/venta/venta.page').then( m => m.VentaPage)
  },
  {
    path: 'casilla',
    loadComponent: () => import('./paginas/casilla/casilla.page').then( m => m.CasillaPage)
  },
  {
    path: 'etiqueta',
    loadComponent: () => import('./paginas/etiqueta/etiqueta.page').then( m => m.EtiquetaPage)
  },
  {
    path: 'boton-flo',
    loadComponent: () => import('./paginas/boton-flo/boton-flo.page').then( m => m.BotonFloPage)
  },
  {
    path: 'searchbar',
    loadComponent: () => import('./paginas/searchbar/searchbar.page').then( m => m.SearchbarPage)
  },
  {
    path: 'segment',
    loadComponent: () => import('./paginas/segment/segment.page').then( m => m.SegmentPage)
  },
  {
    path: 'radio',
    loadComponent: () => import('./paginas/radio/radio.page').then( m => m.RadioPage)
  },
  {
    path: 'range',
    loadComponent: () => import('./paginas/range/range.page').then( m => m.RangePage)
  },
  {
    path: 'icon',
    loadComponent: () => import('./paginas/icon/icon.page').then( m => m.IconPage)
  },
  {
    path: 'alert',
    loadComponent: () => import('./paginas/alert/alert.page').then( m => m.AlertPage)
  },
  {
    path: 'infinite-scroll',
    loadComponent: () => import('./paginas/infinite-scroll/infinite-scroll.page').then( m => m.InfiniteScrollPage)
  },
  {
    path: 'refresher',
    loadComponent: () => import('./paginas/refresher/refresher.page').then( m => m.RefresherPage)
  },
  {
    path: 'grid',
    loadComponent: () => import('./paginas/grid/grid.page').then( m => m.GridPage)
  },
  {
    path: 'item-sliding',
    loadComponent: () => import('./paginas/item-sliding/item-sliding.page').then( m => m.ItemSlidingPage)
  },
  {
    path: 'progress-bar',
    loadComponent: () => import('./paginas/progress-bar/progress-bar.page').then( m => m.ProgressBarPage)
  },
  {
    path: 'breadcrumbs',
    loadComponent: () => import('./paginas/breadcrumbs/breadcrumbs.page').then( m => m.BreadcrumbsPage)
  },
  {
    path: 'toast',
    loadComponent: () => import('./paginas/toast/toast.page').then( m => m.ToastPage)
  },
  {
    path: 'input',
    loadComponent: () => import('./paginas/input/input.page').then( m => m.InputPage)
  },
  {
    path: 'avatar',
    loadComponent: () => import('./paginas/avatar/avatar.page').then( m => m.AvatarPage)
  },
  {
    path: 'select',
    loadComponent: () => import('./paginas/select/select.page').then( m => m.SelectPage)
  },
  {
    path: 'spinner',
    loadComponent: () => import('./paginas/spinner/spinner.page').then( m => m.SpinnerPage)
  },
  {
    path: 'textarea',
    loadComponent: () => import('./paginas/textarea/textarea.page').then( m => m.TextareaPage)
  },
  {
    path: 'list',
    loadComponent: () => import('./paginas/list/list.page').then( m => m.ListPage)
  },
  {
    path: 'modal',
    loadComponent: () => import('./paginas/modal/modal.page').then( m => m.ModalPage)
  },
  {
    path: 'calculadora',
    loadComponent: () => import('./paginas/calculadora/calculadora.page').then( m => m.CalculadoraPage)
  },
];
