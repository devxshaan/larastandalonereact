export const portalMenuItems = [
  { title: 'Dashboard', path: '/portal', icon: 'LayoutDashboard' }, 
  { title: 'Subscriptions', path: '/portal/subscriptions', icon: 'CreditCard' },
  { title: 'Payments', path: '/portal/payments', icon: 'Receipt' },
  // { title: 'Profile', path: '/portal/profile', icon: 'User' },
  { title: 'Orders', path: '/portal/orders', icon: 'Package' },
  { title: 'Invoices', path: '/portal/invoices', permission: 'invoices.view.own', icon: 'FileText' },
];