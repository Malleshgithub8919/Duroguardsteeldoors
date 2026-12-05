export const benefitContent = [
  {
    id: 'premium-steel-door-designs',
    title: 'Premium steel door designs',
    description: '',
    status: 'approved',
  },
  {
    id: 'elegant-modern-finishes',
    title: 'Elegant and modern finishes',
    description: '',
    status: 'approved',
  },
  {
    id: 'attractive-designer-entrance-doors',
    title: 'Attractive designer entrance doors',
    description: '',
    status: 'approved',
  },
  {
    id: 'wood-finish-decorative-collections',
    title: 'Wood-finish and decorative collections',
    description: '',
    status: 'approved',
  },
  {
    id: 'multiple-styles-for-homes',
    title: 'Multiple styles to suit different homes',
    description: '',
    status: 'approved',
  },
  {
    id: 'customer-focused-service',
    title: 'Customer-focused service',
    description: '',
    status: 'approved',
  },
];

export const approvedBenefits = benefitContent.filter(
  (benefit) => benefit.status === 'approved' && benefit.title.trim(),
);
