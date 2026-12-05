export default function Container({ as: Element = 'div', className = '', children }) {
  const classes = ['container', className].filter(Boolean).join(' ');

  return <Element className={classes}>{children}</Element>;
}
